import type React from 'react';
import type { AgentState, TrackReference } from '@livekit/components-react';
import { cn } from '@/lib/utils';
import { type AIState, CircularVisualizer } from '../cicular-visualizer';

interface AgentAudioTileProps {
  state: AgentState;
  audioTrack: TrackReference;
  className?: string;
}

// Map LiveKit AgentState to our AIState
const mapAgentStateToAIState = (agentState: AgentState): AIState => {
  switch (agentState) {
    case 'listening':
      return 'listening';
    case 'speaking':
      return 'speaking';
    case 'thinking':
      return 'thinking';
    default:
      return 'idle';
  }
};

export const AgentTile = ({
  state,
  audioTrack,
  className,
  ...props
}: React.ComponentProps<'div'> & AgentAudioTileProps) => {
  // Extract MediaStreamTrack from TrackReference
  const getAudioTrack = (): MediaStreamTrack | null => {
    if (audioTrack?.publication?.track?.mediaStreamTrack) {
      return audioTrack.publication.track.mediaStreamTrack;
    }
    return null;
  };

  const aiState = mapAgentStateToAIState(state);
  const isActive = state !== ('idle' as AgentState);
  const mediaTrack = getAudioTrack();

  return (
    <div {...props} className={cn('flex flex-col items-center justify-center p-2', className)}>
      <div className="w-[180px] sm:w-[220px] md:w-[280px] lg:w-[320px]">
        <CircularVisualizer
          state={aiState}
          isActive={isActive}
          audioTrack={mediaTrack}
          size={120}
          barCount={16}
          options={{
            minIntensity: 0.2,
            maxIntensity: 1.0,
            smoothing: 0.8,
            fftSize: 64,
          }}
          className="h-auto w-full transition-all duration-300"
        />
      </div>
      <div className="mt-1 text-[5px] font-medium text-gray-500">
        {aiState.charAt(0).toUpperCase() + aiState.slice(1)}
      </div>
    </div>
  );
};
