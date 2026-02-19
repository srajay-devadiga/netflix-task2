import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies, isLargeRow, onOpenModal }) => {
    const rowRef = useRef(null);

    const slide = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollBy({ left: offset, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="pl-6 md:pl-16 my-8 md:my-12 animate-fadeIn">
            {/* Section Title with nice typography */}
            <h2 className="text-white text-lg md:text-xl font-bold mb-4 md:mb-6 tracking-wide flex items-center gap-2">
                {title}
                <span className="text-xs font-normal text-gray-600 hidden md:inline-block tracking-normal ml-2 opacity-0 group-hover:opacity-100 transition-opacity">Explore</span>
            </h2>

            <div className="relative group">
                <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-netflix-deepBlack to-transparent z-10 pointer-events-none"></div>

                <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-netflix-red text-white p-3 rounded-full cursor-pointer z-20 hidden md:group-hover:flex items-center justify-center transition-all duration-300 backdrop-blur-sm -ml-4"
                    onClick={() => slide(-600)}
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                <div
                    ref={rowRef}
                    className="flex items-start gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth no-scrollbar py-4 pr-16"
                >
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            isLargeRow={isLargeRow}
                            onOpenModal={onOpenModal}
                        />
                    ))}
                </div>

                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-netflix-deepBlack to-transparent z-10 pointer-events-none"></div>

                <button
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-netflix-red text-white p-3 rounded-full cursor-pointer z-20 hidden md:group-hover:flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
                    onClick={() => slide(600)}
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
