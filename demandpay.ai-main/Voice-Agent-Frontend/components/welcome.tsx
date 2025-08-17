'use client';

import type React from 'react';
import { useState } from 'react';
import { useCallStore } from './store/callStore';

interface WelcomeProps {
  disabled?: boolean;
  startButtonText?: string;
  onStartCall: (userId: string) => Promise<void>;
}

export const Welcome = ({
  disabled = false,
  startButtonText = 'Start Call',
  onStartCall,
  ...props
}: WelcomeProps & Omit<React.ComponentProps<'div'>, keyof WelcomeProps>) => {
  const [userId, setUserId] = useState('');
  const [isValidId, setIsValidId] = useState(false);

  const handleUserIdChange = (value: string) => {
    setUserId(value);
    setIsValidId(value.trim().length >= 3);
  };

  const triggerSendMessage = useCallStore((state) => state.triggerSendMessage);

  const handleStartCall = async () => {
    if (isValidId && userId.trim()) {
      localStorage.setItem('userId', userId.trim());
      try {
        await onStartCall(userId.trim());
        if (localStorage.getItem('connection') === 'true') {
          triggerSendMessage();
        }
      } catch (error) {
        console.error('failed to start a call:', error);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isValidId && !disabled) {
      handleStartCall();
    }
  };

  return (
    <div
      {...props}
      inert={disabled}
      className="fixed inset-0 z-10 mx-auto flex h-svh flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 text-center"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 animate-pulse rounded-full bg-blue-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
        <div className="animation-delay-2000 absolute -bottom-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-purple-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
      </div>

      {/* Title Section */}
      <div className="z-10 mb-10 space-y-3">
        <div className="mb-3 flex items-center justify-center gap-3">
          {/* Sparkles Icon */}
          <svg className="h-6 w-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 2a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0V6H3a1 1 0 110-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 8.134a1 1 0 010 1.732L14.146 10.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 10.8 6.5 9.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z"
              clipRule="evenodd"
            />
          </svg>
          <h1 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
            Demi
          </h1>
        </div>
        <p className="max-w-md text-lg leading-relaxed font-medium text-slate-700">
          Your Smart Payment Assistant
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-slate-500">
          Enter your ID to start a secure payment session
        </p>
      </div>

      {/* Input Section */}
      <div className="z-10 w-full max-w-sm space-y-5">
        <div className="space-y-3">
          <label htmlFor="userId" className="sr-only">
            User ID
          </label>
          <div className="group relative">
            {/* User Icon */}
            <svg
              className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 transform text-slate-400 transition-colors group-focus-within:text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <input
              id="userId"
              type="text"
              value={userId}
              onChange={(e) => handleUserIdChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your ID"
              className={`w-full rounded-2xl border-2 bg-white/80 py-4 pr-4 pl-1 text-center text-lg placeholder-slate-400 shadow-lg backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:outline-none ${
                userId && !isValidId
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
              disabled={disabled}
              autoComplete="username"
              autoFocus
            />
            {/* Validation Check Icon */}
            {userId && isValidId && (
              <svg
                className="absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 transform text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
          {userId && !isValidId && (
            <p className="flex items-center gap-2 text-left text-sm text-red-500">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              ID must be at least 3 characters long
            </p>
          )}
        </div>

        <button
          onClick={handleStartCall}
          className={`w-full transform rounded-2xl px-6 py-4 text-lg font-semibold shadow-lg transition-all duration-300 ${
            disabled || !isValidId
              ? 'cursor-not-allowed bg-slate-300 text-slate-500'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:scale-[1.02] hover:from-blue-700 hover:to-blue-800 hover:shadow-xl active:scale-[0.98]'
          } focus:ring-4 focus:ring-blue-500/30 focus:outline-none`}
          disabled={disabled || !isValidId}
        >
          {disabled ? (
            <div className="flex items-center justify-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-400/30 border-t-slate-400"></div>
              Loading...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">{startButtonText}</div>
          )}
        </button>
      </div>

      {/* Security Footer */}
      <div className="z-10 mt-10 flex items-center justify-center gap-6 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span>Secure</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a1 1 0 100 2 2 2 0 012 2 1 1 0 102 0 4 4 0 00-4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span>Encrypted</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span>Trusted</span>
        </div>
      </div>
    </div>
  );
};
