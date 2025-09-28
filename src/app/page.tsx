'use client';

import { useState, useEffect } from 'react';
import StoriesList from '@/components/StoriesList';
import StoriesListDebug from '@/components/StoriesListDebug';
import StoryViewer from '@/components/StoryViewer';
import MobileOnlyWrapper from '@/components/MobileOnlyWrapper';
import { UserStories } from '@/types/story';

export default function Home() {
  const [storiesData, setStoriesData] = useState<UserStories[]>([]);
  const [selectedUserIndex, setSelectedUserIndex] = useState<number | null>(null);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch('/stories.json');
        const data = await response.json();
        setStoriesData(data);
      } catch (error) {
        console.error('Error fetching stories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  // Handle jump to specific story
  useEffect(() => {
    const handleJumpToStory = (event: CustomEvent) => {
      setSelectedStoryIndex(event.detail);
    };

    window.addEventListener('jumpToStory', handleJumpToStory as EventListener);
    return () => {
      window.removeEventListener('jumpToStory', handleJumpToStory as EventListener);
    };
  }, []);

  const handleStorySelect = (userIndex: number) => {
    setSelectedUserIndex(userIndex);
    setSelectedStoryIndex(0);
  };

  const handleCloseStory = () => {
    setSelectedUserIndex(null);
    setSelectedStoryIndex(0);
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const handleNextStory = () => {
    if (selectedUserIndex === null) return;
    
    const currentUser = storiesData[selectedUserIndex];
    if (selectedStoryIndex < currentUser.stories.length - 1) {
      // Move to next story within same user
      setSelectedStoryIndex(selectedStoryIndex + 1);
    } else {
      // Move to next user's first story
      if (selectedUserIndex < storiesData.length - 1) {
        setSelectedUserIndex(selectedUserIndex + 1);
        setSelectedStoryIndex(0);
      } else {
        // End of all stories, close viewer
        handleCloseStory();
      }
    }
  };

  const handlePrevStory = () => {
    if (selectedUserIndex === null) return;
    
    if (selectedStoryIndex > 0) {
      // Move to previous story within same user
      setSelectedStoryIndex(selectedStoryIndex - 1);
    } else {
      // Move to previous user's last story
      if (selectedUserIndex > 0) {
        const prevUserIndex = selectedUserIndex - 1;
        setSelectedUserIndex(prevUserIndex);
        setSelectedStoryIndex(storiesData[prevUserIndex].stories.length - 1);
      }
      // If already at first user's first story, do nothing (stay at beginning)
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <MobileOnlyWrapper>
      <main className={`min-h-screen transition-colors duration-300 ${
        isDarkTheme 
          ? 'bg-black text-white' 
          : 'bg-white text-black'
      }`}>
        {selectedUserIndex !== null ? (
        <StoryViewer
          userStories={storiesData[selectedUserIndex]}
          currentStoryIndex={selectedStoryIndex}
          onClose={handleCloseStory}
          onNext={handleNextStory}
          onPrev={handlePrevStory}
          isDarkTheme={isDarkTheme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <div className="pt-safe-top">
          <div className="px-4 py-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">Stories</h1>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className={`touch-target p-4 rounded-full transition-all duration-200 ${
                  isDarkTheme 
                    ? 'bg-gray-800 text-white active:bg-gray-700' 
                    : 'bg-gray-200 text-black active:bg-gray-300'
                }`}
                title={isDarkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkTheme ? (
                  // Sun icon for light mode
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  // Moon icon for dark mode
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
            
            <StoriesList 
              storiesData={storiesData} 
              onStorySelect={handleStorySelect}
              isDarkTheme={isDarkTheme}
            />
          </div>
        </div>
        )}
      </main>
    </MobileOnlyWrapper>
  );
}