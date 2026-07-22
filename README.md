# CodeAlpha Music Player

A premium, modern music player web application built with HTML5, CSS3, and Vanilla JavaScript. Features a Spotify-inspired glassmorphism UI with smooth animations, playlist management, audio controls, and responsive design.

## Live Preview

Open `index.html` in your browser to see the application in action.

## Features

### Core Player
- Play, Pause, Next, Previous controls
- Seek bar with click & drag support
- Volume control with mute toggle
- Shuffle and Repeat (one/all) modes
- Auto-next song playback
- Playback speed control (0.5x - 2x)

### Playlist Management
- 12 pre-loaded sample songs with metadata
- Click-to-play from any view
- Remove songs from playlist
- Sort by title, artist, or duration

### Favorites & History
- Favorite/unfavorite songs with heart animation
- Recently played history tracking
- Persistent favorites via localStorage

### Search
- Live search across song titles, artists, and albums
- Instant results with highlighted matches
- Search in both header and dedicated search view

### Themes
- Dark mode (default)
- Light mode
- Automatic preference saving via localStorage

### UI/UX
- Glassmorphism design with soft shadows
- Floating animated background shapes
- Smooth page transitions and hover effects
- Album cover rotation while playing
- Equalizer animation on mobile player
- Button ripple effects
- Loading screen with animated bars
- Toast notification system

### Views
- Home (greeting, recently played, featured, all songs)
- Search (large search with live results)
- Favorites (dedicated favorites list)
- Recently Played (history view)
- Queue (up next management)

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Play/Pause |
| `Left Arrow` | Previous |
| `Right Arrow` | Next |
| `Up Arrow` | Volume Up |
| `Down Arrow` | Volume Down |
| `M` | Mute/Unmute |
| `S` | Toggle Shuffle |
| `R` | Cycle Repeat |
| `F` | Toggle Favorite |
| `L` | Toggle Lyrics |
| `?` | Show Shortcuts |
| `Esc` | Close Panels |

### Responsive Design
- 320px (small mobile)
- 375px (iPhone SE)
- 425px (iPhone Pro Max)
- 768px (tablet)
- 1024px (small desktop)
- 1440px+ (large desktop)
- Landscape tablet support

### Accessibility
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Reduced motion support
- High contrast mode support

## Technologies

- **HTML5** - Semantic markup, audio element, accessibility
- **CSS3** - Custom properties, Grid, Flexbox, animations, glassmorphism
- **Vanilla JavaScript** - ES6+ IIFE, localStorage, event delegation

## Folder Structure

```
CodeAlpha_MusicPlayer/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Complete styling
├── js/
│   └── script.js       # Application logic
├── music/              # Audio files (add your own)
├── images/             # Cover images (add your own)
├── assets/             # Additional assets
├── README.md           # This file
└── LICENSE             # MIT License
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/CodeAlpha_MusicPlayer.git
   ```

2. Navigate to the project:
   ```bash
   cd CodeAlpha_MusicPlayer
   ```

3. Open `index.html` in your browser.

No build tools or dependencies required.

## Usage Guide

1. **Browse songs** on the Home view
2. **Click a song** to start playing
3. **Use controls** at the bottom to play/pause, skip, adjust volume
4. **Search** for songs using the search bar
5. **Favorite** songs by clicking the heart icon
6. **Toggle theme** with the sun/moon button in the top bar
7. **View lyrics** by clicking the lyrics button
8. **Use keyboard shortcuts** for quick control

### Adding Your Own Music

1. Place audio files in the `music/` folder
2. Place cover images in the `images/` folder
3. Edit the `SONGS` array in `js/script.js` to reference your files:

```javascript
{
  id: 1,
  title: 'Your Song Title',
  artist: 'Artist Name',
  album: 'Album Name',
  cover: 'images/your-cover.jpg',
  duration: 240, // seconds
  audio: 'music/your-song.mp3',
  lyrics: 'Your lyrics here...'
}
```

## Future Improvements

- Web Audio API visualizer integration
- Drag-and-drop playlist reordering
- Crossfade between songs
- Audio equalizer controls
- Offline support with Service Worker
- Playlist import/export
- Social sharing integration
- Podcast support
- Multi-language support

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Design inspired by Spotify, Apple Music, and Linear
- Built for the CodeAlpha Frontend Development Internship
- Fonts: [Inter](https://fonts.google.com/specimen/Inter)
