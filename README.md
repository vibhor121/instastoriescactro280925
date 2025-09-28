# Instagram Stories Clone

A simplified version of the Instagram Stories feature built with Next.js, TypeScript, and Tailwind CSS. This application is optimized for mobile devices and provides a smooth, Instagram-like experience for viewing stories.

## Features

✅ **Horizontal Stories List**: Scrollable list of user stories with Instagram-style gradient rings  
✅ **Full-Screen Story Viewer**: Immersive story viewing experience  
✅ **Auto-Advance**: Stories automatically advance every 5 seconds  
✅ **Progress Indicators**: Visual progress bars for each story  
✅ **Touch Navigation**: Tap left/right sides to navigate between stories  
✅ **Pause on Hold**: Hold down to pause story progression  
✅ **Smooth Transitions**: Fluid animations between stories  
✅ **Mobile-First Design**: Optimized for mobile devices with touch support  
✅ **Loading States**: Proper loading indicators for better UX  

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management and lifecycle handling

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and mobile optimizations
│   ├── layout.tsx           # Root layout with mobile meta tags
│   └── page.tsx             # Main page component
├── components/
│   ├── StoriesList.tsx      # Horizontal scrollable stories list
│   └── StoryViewer.tsx      # Full-screen story viewer with controls
└── types/
    └── story.ts             # TypeScript interfaces
public/
└── stories.json             # Sample stories data
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Viewing Stories
- Tap on any user's avatar in the horizontal list to start viewing their stories
- Stories will automatically advance every 5 seconds
- Tap the left side of the screen to go to the previous story
- Tap the right side of the screen to go to the next story
- Hold down anywhere on the screen to pause the current story
- Tap the X button to close the story viewer

### Mobile Experience
- The app is optimized for mobile devices
- Supports safe area insets for notched devices
- Touch-friendly interface with haptic feedback
- Smooth scrolling and transitions

## Customization

### Adding New Stories
Edit the `public/stories.json` file to add new users and stories:

```json
{
  "id": 6,
  "username": "new_user",
  "avatar": "https://example.com/avatar.jpg",
  "stories": [
    {
      "id": 601,
      "image": "https://example.com/story1.jpg",
      "timestamp": "1h"
    }
  ]
}
```

### Styling
- Global styles are in `src/app/globals.css`
- Component-specific styles use Tailwind CSS classes
- Mobile-specific optimizations included

## Features Implemented

- [x] Horizontal scrollable stories list
- [x] External JSON data source
- [x] Full-screen story viewer
- [x] Left/right tap navigation
- [x] Auto-advance (5 seconds)
- [x] Progress indicators
- [x] Loading states
- [x] Smooth transitions
- [x] Mobile-only optimization
- [x] Touch feedback
- [x] Pause on hold functionality

## Browser Support

- Modern mobile browsers (iOS Safari, Chrome Mobile, etc.)
- Optimized for touch devices
- Progressive Web App features included

## Performance

- Optimized images with Next.js Image component
- Efficient state management
- Smooth 60fps animations
- Minimal bundle size with no external libraries for core functionality# instastoriescactro280925
