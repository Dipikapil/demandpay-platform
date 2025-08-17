'use client';

import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export type AIState = 'idle' | 'listening' | 'speaking' | 'thinking';

interface CircularVisualizerProps {
  state: AIState;
  isActive: boolean;
  audioTrack?: MediaStreamTrack | HTMLAudioElement | null;
  size?: number;
  className?: string;
  barCount?: number;
  options?: {
    minIntensity?: number;
    maxIntensity?: number;
    smoothing?: number;
    fftSize?: number;
  };
}

// Extended window type to remove `any`
interface ExtendedWindow extends Window {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
}

export const CircularVisualizer: React.FC<CircularVisualizerProps> = ({
  state,
  isActive,
  audioTrack,
  size = 320,
  className = '',
  barCount = 12,
  options = {},
}) => {
  const { minIntensity = 0.3, maxIntensity = 1.0, smoothing = 0.8, fftSize = 64 } = options;

  const [audioLevels, setAudioLevels] = useState<number[]>(new Array(barCount).fill(minIntensity));

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | MediaElementAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const syntheticIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const cleanup = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (syntheticIntervalRef.current) {
      clearInterval(syntheticIntervalRef.current);
      syntheticIntervalRef.current = null;
    }

    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    analyserRef.current = null;
    dataArrayRef.current = null;
  }, []);

  const applyStateScaling = (value: number, currentState: AIState): number => {
    switch (currentState) {
      case 'listening':
        return Math.max(0.2, value * 1.2);
      case 'speaking':
        return Math.max(0.7, value * 1); // Ensure strong visual feedback
      case 'thinking':
        return 0.4 + value * 0.6;
      default:
        return Math.max(0.3, value);
    }
  };

  const analyzeAudio = useCallback(() => {
    if (!analyserRef.current || !dataArrayRef.current || !isActive) return;

    analyserRef.current.getByteFrequencyData(dataArrayRef.current);

    const newLevels = new Array(barCount).fill(0);
    const binsPerBar = Math.floor(dataArrayRef.current.length / barCount);

    for (let i = 0; i < barCount; i++) {
      let sum = 0;
      const startBin = i * binsPerBar;
      const endBin = Math.min(startBin + binsPerBar, dataArrayRef.current.length);

      for (let j = startBin; j < endBin; j++) {
        sum += dataArrayRef.current[j];
      }

      const average = sum / (endBin - startBin);
      let normalizedValue = average / 255;
      normalizedValue = applyStateScaling(normalizedValue, state);

      newLevels[i] = Math.max(minIntensity, Math.min(maxIntensity, normalizedValue));
    }

    setAudioLevels(newLevels);
    animationFrameRef.current = requestAnimationFrame(analyzeAudio);
  }, [isActive, state, barCount, minIntensity, maxIntensity]);

  const startSyntheticAnimation = useCallback(() => {
    if (!isActive) {
      setAudioLevels(new Array(barCount).fill(minIntensity));
      return;
    }

    syntheticIntervalRef.current = setInterval(() => {
      setAudioLevels(() =>
        new Array(barCount).fill(0).map((_, index) => {
          const time = Date.now() * 0.001;
          const angle = (index / barCount) * Math.PI * 2;
          let intensity: number;

          switch (state) {
            case 'listening':
              intensity = 0.3 + Math.sin(time * 2 + angle * 2) * 0.4 + Math.random() * 0.2;
              break;
            case 'speaking':
              intensity = 0.3 + Math.sin(time * 5 + angle * 2) * 0.2 + Math.random() * 0.2;
              break;
            case 'thinking':
              intensity =
                0.5 + Math.sin(time * 1.5 + angle * 0.5) * 0.4 + Math.sin(time * 0.8) * 0.2;
              break;
            default:
              intensity = minIntensity;
          }

          return Math.max(minIntensity, Math.min(maxIntensity, intensity));
        })
      );
    }, 60);
  }, [isActive, state, barCount, minIntensity, maxIntensity]);

  const setupAudioAnalysis = useCallback(async () => {
    if (!audioTrack || !isActive) return;

    try {
      const win = window as ExtendedWindow;
      audioContextRef.current = new (win.AudioContext || win.webkitAudioContext!)();
      const audioContext = audioContextRef.current;

      analyserRef.current = audioContext.createAnalyser();
      analyserRef.current.fftSize = fftSize;
      analyserRef.current.smoothingTimeConstant = smoothing;

      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);

      if (audioTrack instanceof MediaStreamTrack) {
        const stream = new MediaStream([audioTrack]);
        sourceRef.current = audioContext.createMediaStreamSource(stream);
      } else if (audioTrack instanceof HTMLAudioElement) {
        sourceRef.current = audioContext.createMediaElementSource(audioTrack);
      }

      if (sourceRef.current && analyserRef.current) {
        sourceRef.current.connect(analyserRef.current);
        analyzeAudio();
      }
    } catch (error) {
      console.warn('Audio analysis setup failed, falling back to synthetic animation:', error);
      startSyntheticAnimation();
    }
  }, [audioTrack, isActive, fftSize, smoothing, analyzeAudio, startSyntheticAnimation]);

  useEffect(() => {
    cleanup();

    if (audioTrack && isActive) {
      setupAudioAnalysis();
    } else if (isActive) {
      startSyntheticAnimation();
    } else {
      setAudioLevels(new Array(barCount).fill(minIntensity));
    }

    return cleanup;
  }, [
    audioTrack,
    isActive,
    setupAudioAnalysis,
    startSyntheticAnimation,
    cleanup,
    barCount,
    minIntensity,
  ]);

  const getStateColor = (currentState: AIState) => {
    switch (currentState) {
      case 'listening':
        return 'var(--demandpayprimary)';
      case 'speaking':
        return '#10B981';
      case 'thinking':
        return '#8B5CF6';
      default:
        return 'var(--demandpayprimary)';
    }
  };

  const radius = size * 0.3;
  const centerSize = size * 0.42;

  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Audio visualizer in ${state} state`}
    >
      {/* Bars */}
      <svg width={size} height={size} className="absolute inset-0">
        {audioLevels.map((level, index) => {
          const angle = (index / barCount) * 2 * Math.PI - Math.PI / 2;
          const barHeight = 7 + level * 10;

          const innerX = size / 2 + Math.cos(angle) * radius;
          const innerY = size / 2 + Math.sin(angle) * radius;
          const outerX = size / 2 + Math.cos(angle) * (radius + barHeight);
          const outerY = size / 2 + Math.sin(angle) * (radius + barHeight);

          return (
            <line
              key={index}
              x1={innerX}
              y1={innerY}
              x2={outerX}
              y2={outerY}
              stroke={getStateColor(state)}
              strokeWidth="3"
              strokeLinecap="round"
              className="transition-all duration-150 ease-out"
              style={{
                opacity: isActive ? 0.7 + level * 0.3 : 0.4,
              }}
            />
          );
        })}
      </svg>

      {/* Center bot gif */}
      <div
        className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 transform items-center justify-center overflow-hidden rounded-full border-2 bg-white shadow-lg"
        style={{
          width: centerSize,
          height: centerSize,
          borderColor: getStateColor(state),
          boxShadow: isActive ? `0 0 20px ${getStateColor(state)}40` : undefined,
        }}
      >
        <Image
          src="/bot.gif"
          alt="Bot animation"
          width={100}
          height={100}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Outer ring */}
      <div
        className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
          isActive ? 'opacity-30' : 'opacity-20'
        }`}
        style={{ borderColor: getStateColor(state) }}
      />

      {/* Pulse ring */}
      {isActive && (
        <>
          <div
            className="absolute inset-0 animate-ping rounded-full border opacity-20"
            style={{
              borderColor: getStateColor(state),
              animationDuration: '2s',
            }}
          />
          <div
            className="absolute inset-4 animate-ping rounded-full border opacity-10"
            style={{
              borderColor: getStateColor(state),
              animationDuration: '3s',
              animationDelay: '0.5s',
            }}
          />
        </>
      )}
    </div>
  );
};
