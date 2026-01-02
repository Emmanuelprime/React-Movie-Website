# 🎬 React Movie Website

A modern, feature-rich movie discovery web application built with React and powered by The Movie Database (TMDB) API. Browse popular movies, search for your favorites, watch trailers, and manage your personal favorites collection with a stunning, responsive UI.

![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?logo=vite)
![React Router](https://img.shields.io/badge/React_Router-7.11.0-ca4245?logo=reactrouter)

## ✨ Features

### 🎥 Movie Discovery
- **Popular Movies**: Browse trending and popular movies fetched from TMDB API
- **Search Functionality**: Search for any movie by title with real-time results
- **Movie Details**: View comprehensive information including:
  - Movie titles and release years
  - High-quality poster images
  - Plot descriptions/overviews
  - Ratings and reviews

### 🎞️ Trailer Playback
- **Watch Trailers**: Click any movie to watch its official trailer
- **YouTube Integration**: Seamless YouTube player integration in a beautiful modal
- **Auto-play**: Trailers start automatically when opened
- **Keyboard Support**: Press ESC to close the trailer modal

### ⭐ Favorites Management
- **Add to Favorites**: Save movies to your personal favorites collection
- **Remove from Favorites**: Easily manage your favorites list
- **Persistent Storage**: Favorites are saved locally and persist across sessions
- **Dedicated Favorites Page**: View all your saved movies in one place

### 🎨 Modern UI/UX
- **Stunning Gradient Design**: Purple-blue gradient background with red accents
- **Glassmorphism Effects**: Modern frosted glass effects throughout
- **Smooth Animations**: 
  - Hover effects on cards
  - Staggered fade-in animations
  - Heartbeat animation for favorites
  - Smooth transitions and transforms
- **Responsive Layout**: Fully responsive design that works on all devices
- **Sticky Navigation**: Navigation bar stays fixed at the top while scrolling
- **Custom Scrollbar**: Styled scrollbar with gradient theme

### 🎯 User Experience
- **Grid Layout**: Adaptive grid that shows 3-5 movies per row based on screen size
- **Loading States**: Visual feedback while fetching data
- **Error Handling**: Graceful error messages for failed requests
- **Empty States**: Friendly messages when no favorites or search results

## 🚀 Technologies Used

### Frontend Framework
- **React** (v19.2.0) - UI library with hooks and context API
- **React Router DOM** (v7.11.0) - Client-side routing
- **Vite** (v7.2.4) - Fast build tool and dev server

### Styling
- **Custom CSS** - Modular CSS files with modern features:
  - CSS Variables for theming
  - Flexbox & Grid layouts
  - CSS animations and transitions
  - Gradient backgrounds
  - Backdrop filters (glassmorphism)

### API Integration
- **TMDB API** (The Movie Database)
  - Popular movies endpoint
  - Search movies endpoint
  - Movie videos/trailers endpoint

### State Management
- **React Context API** - Global state for favorites management
- **React Hooks** - useState, useEffect, useContext for local state

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and media files
│   ├── components/        # React components
│   │   ├── MovieCard.jsx      # Individual movie card component
│   │   ├── NavBar.jsx         # Navigation bar component
│   │   └── TrailerModal.jsx   # Trailer video modal component
│   ├── contexts/          # React Context providers
│   │   └── MovieContext.jsx   # Favorites management context
│   ├── css/               # Stylesheets
│   │   ├── App.css            # Main app styles
│   │   ├── Favorites.css      # Favorites page styles
│   │   ├── Home.css           # Home page styles
│   │   ├── index.css          # Global styles and CSS variables
│   │   ├── MovieCard.css      # Movie card styles
│   │   ├── Navbar.css         # Navigation bar styles
│   │   └── TrailerModal.css   # Trailer modal styles
│   ├── pages/             # Page components
│   │   ├── Favorites.jsx      # Favorites page
│   │   └── Home.jsx           # Home page with search
│   ├── services/          # API services
│   │   └── api.js             # TMDB API functions
│   ├── App.jsx            # Main app component with routes
│   └── main.jsx           # App entry point
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- TMDB API key (free from [themoviedb.org](https://www.themoviedb.org/))

### Step 1: Clone the Repository
```bash
git clone https://github.com/Emmanuelprime/React-Movie-Website
cd "React Movie Website/frontend"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure API Key
**Important**: Never commit your API keys to version control!

1. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Create a `.env` file in the frontend directory:
```bash
cp .env.example .env
```
3. Open `.env` and replace `your_api_key_here` with your actual API key:
```env
VITE_TMDB_API_KEY=your_actual_api_key_here
```

**Note**: The `.env` file is already in `.gitignore` to prevent accidental exposure of your API key.

### Step 4: Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Step 5: Build for Production
```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🎯 Usage

### Browsing Movies
1. Open the application - popular movies load automatically
2. Scroll through the grid of movie cards
3. Hover over any movie to see the "Watch Trailer" button

### Searching Movies
1. Use the search bar at the top of the home page
2. Type a movie title
3. Click "Search" or press Enter
4. Results appear in the grid below

### Watching Trailers
1. Hover over a movie card
2. Click "▶ Watch Trailer" button
3. Trailer plays in a full-screen modal
4. Click the X button or press ESC to close

### Managing Favorites
1. Click the heart (♥) icon on any movie card to add to favorites
2. Heart turns red when added
3. Click again to remove from favorites
4. Visit the "Favorites" page to see all saved movies

### Navigation
- **Home**: Browse and search movies
- **Favorites**: View your saved movies collection

## 🎨 Design Features

### Color Scheme
- **Primary**: Red (#e50914) - Netflix-inspired
- **Secondary**: Dark purple (#831010)
- **Background**: Purple-blue gradient (#0f0c29 → #302b63 → #24243e)
- **Accent**: Gold (#ffd700) for ratings and highlights
- **Text**: White and light gray for readability

### Animations
- **Fade-in**: Staggered entrance animations for movie grids
- **Hover Effects**: Scale and lift transformations on cards
- **Heartbeat**: Pulsing animation when adding favorites
- **Slide-up**: Smooth modal entrance
- **Button Shine**: Shimmer effect on button hover

### Responsive Breakpoints
- **Mobile**: < 768px (1-2 cards per row)
- **Tablet**: 768px - 1200px (2-3 cards per row)
- **Desktop**: 1200px - 1600px (3-4 cards per row)
- **Large Desktop**: > 1600px (4-5 cards per row)

## 🔌 API Integration

### TMDB API Endpoints Used

1. **Get Popular Movies**
   ```
   GET /movie/popular?api_key={API_KEY}
   ```

2. **Search Movies**
   ```
   GET /search/movie?api_key={API_KEY}&query={searchQuery}
   ```

3. **Get Movie Trailers**
   ```
   GET /movie/{movieId}/videos?api_key={API_KEY}
   ```

### API Functions (`src/services/api.js`)
- `getPopularMovies()` - Fetches trending movies
- `searchMovies(query)` - Searches movies by title
- `getMovieTrailer(movieId)` - Gets YouTube trailer key

## 🧩 Component Architecture

### Context Provider
- **MovieContext**: Manages global favorites state
  - `favorites`: Array of favorite movies
  - `addToFavorites(movie)`: Add movie to favorites
  - `removeFromFavorites(movieId)`: Remove movie
  - `isFavorite(movieId)`: Check if movie is favorited

### Key Components
- **App**: Main router component
- **NavBar**: Navigation with Home/Favorites links
- **Home**: Movie search and display page
- **Favorites**: User's saved movies page
- **MovieCard**: Reusable movie display card
- **TrailerModal**: YouTube trailer player modal

## 🐛 Troubleshooting

### Movies not loading
- Check your internet connection
- Verify TMDB API key is valid
- Check browser console for errors

### Trailers not playing
- Some movies may not have trailers available
- Check if YouTube is accessible in your region
- Ensure browser allows iframe embeds

### Favorites not persisting
- Check browser's localStorage permissions
- Clear browser cache and try again

## 🚧 Future Enhancements

- [ ] Movie ratings and reviews
- [ ] Advanced filters (genre, year, rating)
- [ ] User authentication
- [ ] Movie recommendations
- [ ] Dark/Light theme toggle
- [ ] Infinite scroll for movies
- [ ] Share movies on social media
- [ ] Watch providers integration
- [ ] Detailed movie information page
- [ ] Multiple language support

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for the API
- [React](https://react.dev/) for the amazing UI library
- [Vite](https://vitejs.dev/) for the blazing-fast build tool
- [YouTube](https://www.youtube.com/) for trailer hosting

## 👨‍💻 Developer

Built with ❤️ using React and modern web technologies

---

**Note**: This application uses the TMDB API but is not endorsed or certified by TMDB.
