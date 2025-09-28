'use client';

import Image from 'next/image';
import { UserStories } from '@/types/story';

interface StoriesListProps {
  storiesData: UserStories[];
  onStorySelect: (userIndex: number) => void;
  isDarkTheme: boolean;
}

export default function StoriesList({ storiesData, onStorySelect, isDarkTheme }: StoriesListProps) {
  return (
    <div className="overflow-x-auto">
      <div className="flex space-x-4 pb-4">
        {storiesData.map((userStory, index) => (
          <div
            key={userStory.id}
            className="flex-shrink-0 cursor-pointer touch-feedback"
            onClick={() => onStorySelect(index)}
          >
            <div className="relative">
              {/* Story Ring */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-0.5">
                <div className={`w-full h-full rounded-full p-0.5 ${
                  isDarkTheme ? 'bg-black' : 'bg-white'
                }`}>
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={userStory.avatar}
                      alt={userStory.username}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                </div>
              </div>
              
              {/* Story Count Badge */}
              {userStory.stories.length > 1 && (
                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {userStory.stories.length}
                </div>
              )}
            </div>
            
            {/* Username */}
            <p className={`text-center text-sm mt-2 max-w-[80px] truncate ${
              isDarkTheme ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {userStory.username}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
