import React from 'react';
import type { Movie } from '../types';
import { Star } from 'lucide-react';

interface MovieGridProps {
  movies: Movie[];
  title: string;
  onMovieClick: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies, title, onMovieClick }) => {
  return (
    <div className="px-8 md:px-16 py-12">
      <h3 className="text-2xl font-bold mb-8 tracking-wide text-gray-200">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="group relative cursor-pointer transition-all duration-300 transform hover:scale-105"
            onClick={() => onMovieClick(movie)}
          >
            <div className="relative overflow-hidden rounded-lg aspect-[2/3] shadow-lg border border-white/5">
              <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title || movie.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-xs text-gray-300 line-clamp-2 mb-2">{movie.overview}</p>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-xs font-bold">{(movie.vote_average || 0).toFixed(1)}</span>
                   </div>
                   <span className="text-[10px] text-gray-400 font-medium">
                      {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}
                   </span>
                </div>
              </div>
            </div>
            <h4 className="mt-3 text-sm font-semibold text-gray-300 group-hover:text-white transition-colors truncate">
              {movie.title || movie.name}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
