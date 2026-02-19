# Netflix Clone (OMDb Integration)

A production-ready movie streaming web application that fetches dynamic data from the OMDb API.

## 🚀 Features

- **Dynamic Data**: Fetches real movie data (posters, plots, ratings) from OMDb.
- **Cinematic UI**: Deep black theme, split-screen hero, and immersive animations.
- **Smart Search**: Debounced real-time search functionality.
- **Detailed Modal**: View full movie details including Director, Cast, and Awards.
- **"My List"**: Persist your favorite movies using LocalStorage.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) (Vite)
- **API**: [OMDb API](http://www.omdbapi.com/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)

## 📂 Project Structure

```
src/
├── api/
│   └── omdb.js          # API service configuration
├── components/
│   ├── Navbar.jsx       # Search & Navigation
│   ├── HeroBanner.jsx   # Featured movie w/ simulated backdrop
│   ├── MovieRow.jsx     # Horizontal lists
│   ├── MovieCard.jsx    # Displays OMDb data
│   ├── MovieModal.jsx   # Fetches full details on open
│   └── ...
├── App.jsx              # Main data orchestration
└── index.css            # Global styles
```

## ⚡ Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🔑 API Key
The project uses a public OMDb key (`ca292b2`). If you encounter rate limits, replace `API_KEY` in `src/api/omdb.js`.

## 📄 License
Educational Case Study.
