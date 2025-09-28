'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { UserStories } from '@/types/story';

interface StoryViewerProps {
  userStories: UserStories;
  currentStoryIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export default function StoryViewer({ 
  userStories, 
  currentStoryIndex, 
  onClose, 
  onNext, 
  onPrev,
  isDarkTheme,
  onToggleTheme
}: StoryViewerProps) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  const currentStory = userStories.stories[currentStoryIndex];
  const STORY_DURATION = 5000; // 5 seconds

  // Reset progress when story changes
  useEffect(() => {
    setProgress(0);
    setIsLoading(true);
    setIsPaused(false);
    pausedTimeRef.current = 0;
  }, [currentStoryIndex]);

  // Auto-advance logic
  useEffect(() => {
    if (isLoading || isPaused) return;

    startTimeRef.current = Date.now() - pausedTimeRef.current;
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / STORY_DURATION) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        onNext();
      }
    };

    intervalRef.current = setInterval(updateProgress, 50);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isLoading, isPaused, onNext, currentStoryIndex]);

  // Handle image load
  const handleImageLoad = () => {
    setIsLoading(false);
  };

  // Handle touch/click navigation
  const handleLeftTap = () => {
    if (currentStoryIndex > 0) {
      // Go to previous story within same user
      onPrev();
    } else {
      // Go to previous user's last story
      onPrev();
    }
  };

  const handleRightTap = () => {
    if (currentStoryIndex < userStories.stories.length - 1) {
      // Go to next story within same user
      onNext();
    } else {
      // Go to next user's first story
      onNext();
    }
  };

  // Handle pause/resume on press and hold
  const handleTouchStart = () => {
    if (!isLoading) {
      setIsPaused(true);
      pausedTimeRef.current = Date.now() - startTimeRef.current;
    }
  };

  const handleTouchEnd = () => {
    if (!isLoading) {
      setIsPaused(false);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className={`story-mobile mobile-only flex flex-col transition-colors duration-300 ${
      isDarkTheme ? 'bg-black' : 'bg-white'
    }`}>
      {/* Progress bars */}
      <div className="flex space-x-1 p-2 pt-safe-top">
        {userStories.stories.map((_, index) => (
          <div
            key={index}
            className={`flex-1 mobile-progress rounded-full overflow-hidden ${
              isDarkTheme ? 'bg-gray-600' : 'bg-gray-300'
            }`}
          >
            <div
              className={`h-full rounded-full transition-all duration-100 ease-linear ${
                isDarkTheme ? 'bg-white' : 'bg-black'
              }`}
              style={{
                width: index < currentStoryIndex 
                  ? '100%' 
                  : index === currentStoryIndex 
                    ? `${progress}%` 
                    : '0%'
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <Image
              src={userStories.avatar}
              alt={userStories.username}
              width={32}
              height={32}
              className="object-cover"
            />
          </div>
          <div>
            <p className={`font-semibold text-sm ${
              isDarkTheme ? 'text-white' : 'text-black'
            }`}>{userStories.username}</p>
            <p className={`text-xs ${
              isDarkTheme ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {currentStory.timestamp} • {currentStoryIndex + 1} of {userStories.stories.length}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className={`touch-target p-3 rounded-full transition-all duration-200 ${
              isDarkTheme 
                ? 'bg-gray-800 text-white active:bg-gray-700' 
                : 'bg-gray-200 text-black active:bg-gray-300'
            }`}
            title={isDarkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkTheme ? (
              // Sun icon for light mode
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              // Moon icon for dark mode
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className={`touch-target p-3 rounded-full transition-colors ${
              isDarkTheme 
                ? 'text-white active:bg-gray-800' 
                : 'text-black active:bg-gray-200'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Story Content */}
      <div className="flex-1 relative">
        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}

        {/* Story Image */}
        <div className="relative w-full h-full">
          <Image
            src={currentStory.image}
            alt="Story"
            fill
            className="object-cover"
            onLoad={handleImageLoad}
            priority
          />
          
          {/* Pause indicator */}
          {isPaused && !isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-black bg-opacity-50 rounded-full p-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              </div>
            </div>
          )}

          {/* Mobile-optimized navigation areas */}
          <div className="absolute inset-0 flex">
            {/* Left tap area */}
            <div
              className="touch-nav-area touch-nav-left relative group"
              onClick={handleLeftTap}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Left arrow indicator */}
              {(currentStoryIndex > 0 || userStories.stories.length > 1) && (
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-70 group-active:opacity-100 transition-opacity duration-200">
                  <div className="bg-black bg-opacity-50 rounded-full p-2">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            
            {/* Right tap area */}
            <div
              className="touch-nav-area touch-nav-right relative group"
              onClick={handleRightTap}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Right arrow indicator */}
              {(currentStoryIndex < userStories.stories.length - 1 || userStories.stories.length > 1) && (
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-70 group-active:opacity-100 transition-opacity duration-200">
                  <div className="bg-black bg-opacity-50 rounded-full p-2">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      {userStories.stories.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          <div className="flex items-center justify-between">
            {/* Story indicators (dots) */}
            <div className="flex space-x-2">
              {userStories.stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    // Jump to specific story
                    const event = new CustomEvent('jumpToStory', { detail: index });
                    window.dispatchEvent(event);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentStoryIndex 
                      ? (isDarkTheme ? 'bg-white' : 'bg-black')
                      : index < currentStoryIndex 
                        ? (isDarkTheme ? 'bg-gray-400' : 'bg-gray-500')
                        : (isDarkTheme ? 'bg-gray-600' : 'bg-gray-300')
                  }`}
                />
              ))}
            </div>
            
            {/* Manual navigation buttons */}
            <div className="flex space-x-2">
              <button
                onClick={handleLeftTap}
                disabled={currentStoryIndex === 0}
                className={`p-2 rounded-full transition-all duration-200 ${
                  currentStoryIndex === 0 
                    ? (isDarkTheme ? 'bg-gray-800 text-gray-500' : 'bg-gray-200 text-gray-400')
                    : (isDarkTheme ? 'bg-white bg-opacity-20 text-white hover:bg-opacity-30' : 'bg-black bg-opacity-20 text-black hover:bg-opacity-30')
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={handleRightTap}
                disabled={currentStoryIndex === userStories.stories.length - 1}
                className={`p-2 rounded-full transition-all duration-200 ${
                  currentStoryIndex === userStories.stories.length - 1 
                    ? (isDarkTheme ? 'bg-gray-800 text-gray-500' : 'bg-gray-200 text-gray-400')
                    : (isDarkTheme ? 'bg-white bg-opacity-20 text-white hover:bg-opacity-30' : 'bg-black bg-opacity-20 text-black hover:bg-opacity-30')
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom gradient for better text readability */}
      <div className={`absolute bottom-0 left-0 right-0 h-32 pointer-events-none ${
        isDarkTheme 
          ? 'bg-gradient-to-t from-black via-black/50 to-transparent' 
          : 'bg-gradient-to-t from-white via-white/50 to-transparent'
      }`} />
    </div>
  );
}
