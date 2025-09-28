export interface Story {
  id: number;
  image: string;
  timestamp: string;
}

export interface UserStories {
  id: number;
  username: string;
  avatar: string;
  stories: Story[];
}
