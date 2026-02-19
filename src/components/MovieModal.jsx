import React, { useEffect, useState } from 'react';
import { X, Play, Plus, Check, ThumbsUp } from 'lucide-react';
import { getMovieDetails } from '../api/omdb';

const MovieModal = ({ movie, onClose, myList, toggleMyList }) => {
    const [details, setDetails] = useState(null);

    useEffect(() => {
        if (movie) {
            document.body.style.overflow = 'hidden';
            // Fetch full details
            getMovieDetails(movie.imdbID).then(data => {
                setDetails(data);
            });
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [movie]);

    if (!movie) return null;

    const isInList = myList.some(item => item.imdbID === movie.imdbID);

    // Fallback data if details fail or loading
    const displayMovie = details || movie;
    const isDetailed = !!details;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto animate-fadeIn" onClick={onClose}>
            <div
                className="bg-[#181818] w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl relative border border-white/5"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 bg-black/50 rounded-full p-2 z-20 hover:bg-netflix-red transition-colors"
                >
                    <X className="text-white w-6 h-6" />
                </button>

                {/* Cinematic Backdrop - OMDb doesn't have backdrops, so we use a blurred/darkened poster or variable */}
                <div className="relative h-[45vh] md:h-[60vh] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent z-10"></div>

                    {/* Blurred Background Layer */}
                    <div
                        className="absolute inset-0 bg-cover bg-center blur-xl opacity-50 scale-110"
                        style={{ backgroundImage: `url(${displayMovie.Poster})` }}
                    ></div>

                    {/* Foreground Image/Poster - OMDb is vertical, so maybe we show it on the side or contained? 
                        Let's try a centered approach or just the blurred back with info.
                        Actually, showing the poster clearly is better.
                    */}
                    <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30">
                        <img
                            src={displayMovie.Poster}
                            alt={displayMovie.Title}
                            className="w-full h-full object-cover top-0"
                            style={{ objectPosition: 'center 20%' }}
                        />
                    </div>


                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent pt-32">
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-none drop-shadow-lg">{displayMovie.Title}</h1>

                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            {isDetailed && (
                                <>
                                    <span className="text-green-400 font-bold text-lg">{displayMovie.imdbRating} Rating</span>
                                    <span className="text-gray-400">{displayMovie.Year}</span>
                                    <span className="border border-gray-500/50 bg-gray-800/50 px-2 py-0.5 rounded text-sm text-gray-300">{displayMovie.Rated}</span>
                                    <span className="text-gray-300">{displayMovie.Runtime}</span>
                                </>
                            )}
                        </div>

                        <div className="flex gap-4">
                            <button className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors">
                                <Play className="fill-black w-5 h-5" /> Play
                            </button>
                            <button
                                onClick={() => toggleMyList(movie)}
                                className="flex items-center gap-3 bg-gray-800/80 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-700 transition-colors border border-white/10"
                            >
                                {isInList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                {isInList ? 'Added' : 'My List'}
                            </button>
                            <button className="bg-gray-800/80 rounded-full p-3 hover:bg-gray-700 transition border border-white/10">
                                <ThumbsUp className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Info Grid */}
                <div className="px-8 md:px-12 pb-12 pt-4 grid md:grid-cols-3 gap-10 text-gray-300">
                    <div className="md:col-span-2">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {isDetailed && displayMovie.Genre.split(', ').map((g) => (
                                <span key={g} className="text-xs font-medium bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-300">
                                    {g}
                                </span>
                            ))}
                        </div>
                        <p className="text-lg leading-relaxed text-gray-200">
                            {isDetailed ? displayMovie.Plot : 'Loading details...'}
                        </p>
                    </div>

                    <div className="space-y-6 text-sm">
                        {isDetailed && (
                            <>
                                <div>
                                    <span className="block text-gray-500 mb-1 uppercase tracking-wider text-xs font-bold">Cast</span>
                                    <span className="text-gray-200 leading-relaxed block">{displayMovie.Actors}</span>
                                </div>
                                <div>
                                    <span className="block text-gray-500 mb-1 uppercase tracking-wider text-xs font-bold">Director</span>
                                    <span className="text-gray-200 leading-relaxed block">{displayMovie.Director}</span>
                                </div>
                                <div>
                                    <span className="block text-gray-500 mb-1 uppercase tracking-wider text-xs font-bold">Awards</span>
                                    <span className="text-gray-200">{displayMovie.Awards}</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieModal;
