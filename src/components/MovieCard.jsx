import React, { useState } from 'react';
import { Plus, Play, Info } from 'lucide-react';
import { getMovieDetails } from '../api/omdb';

const MovieCard = ({ movie, isLargeRow, onOpenModal }) => {
    const [details, setDetails] = useState(null);

    if (!movie || movie.Poster === "N/A") return null;

    // OMDb data fields 
    // movie object here is from the Search results: { Title, Year, imdbID, Type, Poster }

    const handleMouseEnter = async () => {
        // Pre-fetch details on hover for the expanded view if needed
        // To save API calls, we might only do this on click, or if we really want the hover effect.
        // For now, let's keep it simple to avoid rate limits on hover unless requested.
        // But the prompt asked for "Hover Expansion Card" with overview/genres.
        // We'll fetch on hover but debounce or verify cache if we had a global store.
        // Local state is fine for now.
        if (!details) {
            const data = await getMovieDetails(movie.imdbID);
            if (data.Response === 'True') {
                setDetails(data);
            }
        }
    };

    const isNew = parseInt(movie.Year) >= 2023;
    const isSeries = movie.Type === 'series';

    return (
        <div
            className={`group relative flex-none transition-all duration-500 ease-in-out cursor-pointer z-10 hover:z-50
        ${isLargeRow ? 'w-[220px] md:w-[280px]' : 'w-[180px] md:w-[220px]'}`}
            onClick={() => onOpenModal(movie)} // Pass basic movie, modal will fetch full details
            onMouseEnter={handleMouseEnter}
        >
            {/* Main Image Container */}
            <div className="relative rounded-lg overflow-hidden aspect-[2/3] shadow-lg bg-netflix-gray/20 group-hover:shadow-2xl group-hover:ring-2 ring-white/20 transition-all">

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2 z-20">
                    {isNew && (
                        <span className="bg-blue-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow-sm">
                            New
                        </span>
                    )}
                    {isSeries && (
                        <span className="bg-netflix-red/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow-sm">
                            Series
                        </span>
                    )}
                </div>

                <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={movie.Poster}
                    alt={movie.Title}
                    loading="lazy"
                />

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300"></div>

                {/* Hover Content (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">

                    <div className="flex items-center justify-between mb-3">
                        <div className="flex gap-2">
                            <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition">
                                <Play className="w-3 h-3 fill-black" />
                            </button>
                            <button className="w-8 h-8 rounded-full border border-gray-400 text-white flex items-center justify-center hover:border-white hover:bg-white/10 transition">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-gray-400 text-white flex items-center justify-center hover:border-white hover:bg-white/10 transition">
                            <Info className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-300 mb-2">
                        {details && (
                            <>
                                <span className="text-green-400">{details.imdbRating} Rating</span>
                                <span className="border border-gray-600 px-1 rounded text-gray-400">{details.Rated}</span>
                                <span>{details.Runtime}</span>
                            </>
                        )}
                        {!details && <span>Loading...</span>}
                    </div>

                    <div className="flex flex-wrap gap-1">
                        {details?.Genre?.split(', ').slice(0, 3).map((g, i) => (
                            <span key={i} className="text-[9px] text-gray-400">
                                {g}{i < 2 ? ' • ' : ''}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Title Below Card */}
            <div className="mt-3 px-1">
                <h3 className="text-sm font-bold text-gray-200 truncate group-hover:text-white transition-colors">{movie.Title}</h3>
            </div>

        </div>
    );
};

export default MovieCard;
