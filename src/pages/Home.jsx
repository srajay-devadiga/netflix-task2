import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import Footer from '../components/Footer';
import SkeletonRow from '../components/Skeleton';
import { searchMovies, getMovieDetails } from '../api/omdb';

const categories = ["Trending", "Top Rated", "Action", "Comedy", "Sci-Fi"];

function Home() {
    const [movies, setMovies] = useState({}); // Object to hold category movies { categoryName: [] }
    const [dataLoading, setDataLoading] = useState(true);
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [myList, setMyList] = useState(() => {
        const saved = localStorage.getItem('myList');
        return saved ? JSON.parse(saved) : [];
    });

    // Initial Data Load
    useEffect(() => {
        const fetchInitialData = async () => {
            setDataLoading(true);
            try {
                const categoryData = {};

                // Fetch categories in parallel
                await Promise.all(categories.map(async (cat) => {
                    let query = cat;
                    if (cat === "Trending") query = "Avengers"; // Simulation
                    if (cat === "Top Rated") query = "Star Wars"; // Simulation

                    const data = await searchMovies(query);
                    if (data.Response === 'True') {
                        categoryData[cat] = data.Search;
                    }
                }));

                setMovies(categoryData);
                // Removed redundant featuredMovie logic as HeroBanner fetches its own data now

            } catch (error) {
                console.error("Failed to load initial data", error);
            } finally {
                setDataLoading(false);
            }
        };

        fetchInitialData();
    }, []);

    // Search Logic with Debounce
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchTerm) {
                setIsSearching(true);
                const data = await searchMovies(searchTerm);
                if (data.Response === 'True') {
                    setSearchResults(data.Search);
                } else {
                    setSearchResults([]);
                }
                setIsSearching(false);
            } else {
                setSearchResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    // Save list logic
    useEffect(() => {
        localStorage.setItem('myList', JSON.stringify(myList));
    }, [myList]);

    const toggleMyList = (movie) => {
        if (myList.some(item => item.imdbID === movie.imdbID)) {
            setMyList(myList.filter(item => item.imdbID !== movie.imdbID));
        } else {
            setMyList([...myList, movie]);
        }
    };

    if (dataLoading) {
        return (
            <div className="bg-netflix-deepBlack min-h-screen font-sans text-white">
                <Navbar onSearch={() => { }} />
                {/* Hero Skeleton */}
                <div className="relative min-h-[90vh] w-full flex items-center justify-center bg-netflix-deepBlack">
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="h-10 w-64 bg-gray-700 rounded mb-4"></div>
                        <div className="h-6 w-48 bg-gray-800 rounded"></div>
                    </div>
                </div>
                <div className="-mt-32 relative z-20 space-y-8">
                    <SkeletonRow />
                    <SkeletonRow />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-netflix-deepBlack min-h-screen font-sans text-white animate-fadeIn">
            <Navbar onSearch={setSearchTerm} />

            {/* Search View */}
            {searchTerm ? (
                <div className="pt-24 px-4 md:px-16 min-h-screen">
                    <h2 className="text-2xl font-bold mb-6">Search Results for "{searchTerm}"</h2>
                    {isSearching ? (
                        <SkeletonRow />
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {searchResults.map(movie => (
                                <div
                                    key={movie.imdbID}
                                    className="relative hover:scale-105 transition-transform duration-300 cursor-pointer"
                                    onClick={() => setSelectedMovie(movie)}
                                >
                                    <img
                                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                                        alt={movie.Title}
                                        className="rounded-lg w-full h-auto object-cover aspect-[2/3]"
                                    />
                                    <div className="mt-2 text-sm font-semibold">{movie.Title}</div>
                                </div>
                            ))}
                            {searchResults.length === 0 && (
                                <div className="col-span-full text-center text-gray-500 py-20">
                                    <p className="text-xl">No movies found.</p>
                                    <p className="text-sm">Try searching for "Batman", "Spider-Man", etc.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <>
                    {/* Main View */}
                    <HeroBanner onOpenModal={setSelectedMovie} />

                    <div className="pb-10 -mt-10 md:-mt-32 relative z-20 space-y-8">
                        {myList.length > 0 && (
                            <MovieRow
                                title="My List"
                                movies={myList}
                                onOpenModal={setSelectedMovie}
                            />
                        )}

                        {categories.map((cat) => {
                            if (!movies[cat] || movies[cat].length === 0) return null;
                            return (
                                <MovieRow
                                    key={cat}
                                    title={cat}
                                    movies={movies[cat]}
                                    isLargeRow={cat === "Trending"}
                                    onOpenModal={setSelectedMovie}
                                />
                            );
                        })}
                    </div>
                </>
            )}

            <Footer />

            {selectedMovie && (
                <MovieModal
                    movie={selectedMovie}
                    onClose={() => setSelectedMovie(null)}
                    myList={myList}
                    toggleMyList={toggleMyList}
                />
            )}
        </div>
    );
}

export default Home;
