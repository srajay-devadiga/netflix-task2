import React, { useEffect, useState } from 'react';
import { Clock, Monitor, AlertCircle } from 'lucide-react';
import { getMovieByTitle } from '../api/omdb';
import SkeletonRow from './Skeleton'; // Or a dedicated HeroSkeleton if available, using existing Skeleton for now or custom loading

const HeroBanner = ({ onOpenModal }) => {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHeroMovie = async () => {
            setLoading(true);
            try {
                // Fetch Avengers: Age of Ultron as requested
                const data = await getMovieByTitle("Avengers: Age of Ultron");
                if (data.Response === 'True') {
                    setMovie(data);
                    // Debug log as requested, to be removed later if needed, but useful for verification now
                    console.log("Hero Movie Data:", data);
                } else {
                    setError(data.Error);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHeroMovie();
    }, []);

    if (loading) {
        return (
            <div className="relative min-h-[90vh] w-full flex items-center justify-center bg-netflix-deepBlack">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-10 w-64 bg-gray-700 rounded mb-4"></div>
                    <div className="h-6 w-48 bg-gray-800 rounded"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="relative min-h-[50vh] w-full flex flex-col items-center justify-center bg-netflix-deepBlack text-red-500">
                <AlertCircle className="w-12 h-12 mb-4" />
                <p className="text-xl font-bold">Failed to load featured title</p>
                <p className="text-sm text-gray-400">{error}</p>
            </div>
        );
    }

    if (!movie) return null;

    // OMDb structure mapping
    const backdropImage = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/1920x1080?text=No+Image";
    const rating = movie.imdbRating || "N/A";
    const year = movie.Year;

    return (
        <div className="relative min-h-[90vh] w-full flex flex-col md:flex-row bg-netflix-deepBlack overflow-hidden pt-20 md:pt-0">

            {/* LEFT: Content */}
            <div className="w-full md:w-1/2 relative z-20 flex flex-col justify-center px-6 md:px-16 py-12 md:py-0 order-2 md:order-1">

                {/* Animated details */}
                <div className="animate-fadeInUp space-y-6 md:space-y-8">

                    {/* Label Badge */}
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-netflix-red flex items-center justify-center rounded text-white font-black text-xs shadow-lg shadow-netflix-red/20">
                            N
                        </div>
                        <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
                            Featured • {movie.Type === 'series' ? 'Series' : 'Movie'}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[0.9] tracking-tighter line-clamp-3">
                        {movie.Title}
                    </h1>

                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-300">
                        <span className="text-green-400 font-bold">{rating !== "N/A" ? `${rating} Rating` : ''}</span>
                        <span className="text-gray-600">•</span>
                        <span>{year}</span>
                        <span className="text-gray-600">•</span>
                        <div className="flex items-center gap-1.5 border border-gray-700 rounded px-1.5 py-0.5 text-xs text-gray-400">
                            <span>HD</span>
                        </div>
                        <span className="text-gray-600">•</span>
                        <span>{movie.Runtime}</span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-md line-clamp-3 md:line-clamp-none">
                        {movie.Plot || "Click 'Details' to see full info about this title."}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4 pt-4">
                        <button className="px-8 py-3 bg-white text-black rounded-full font-bold text-sm tracking-wide hover:bg-gray-200 transition-transform hover:scale-105 active:scale-95 flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Watch Now
                        </button>
                        <button
                            onClick={() => onOpenModal(movie)}
                            className="px-8 py-3 border border-white/20 text-white rounded-full font-bold text-sm tracking-wide hover:bg-white/5 hover:border-white/50 transition-all flex items-center gap-2 group"
                        >
                            <Monitor className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" /> Details
                        </button>
                    </div>

                </div>
            </div>

            {/* RIGHT: Image (Split) */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative order-1 md:order-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-netflix-deepBlack/20 to-netflix-deepBlack z-10 hidden md:block"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-deepBlack via-transparent to-transparent z-10 md:hidden"></div>

                {/* Blurry background for fill */}
                <div
                    className="absolute inset-0 bg-cover bg-center blur-2xl opacity-50 scale-125"
                    style={{ backgroundImage: `url(${backdropImage})` }}
                ></div>

                {/* Main sharp image */}
                <img
                    src={backdropImage}
                    alt={movie.Title}
                    className="w-full h-full object-contain md:object-cover relative z-0 animate-zoomIn mask-image-gradient"
                    style={{ objectPosition: 'center 20%' }}
                />
            </div>

        </div>
    );
};

export default HeroBanner;
