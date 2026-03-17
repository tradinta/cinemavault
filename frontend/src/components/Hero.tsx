import React from 'react';
import { Play, Info } from 'lucide-react';
import type { Movie } from '../types';

interface HeroProps {
  movie: Movie;
}

const Hero: React.FC<HeroProps> = ({ movie }) => {
  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div className="relative w-full h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backdropUrl} 
          alt={movie.title || movie.name}
          className="w-full h-full object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-16 max-w-2xl fade-in">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight leading-tight">
          {movie.title || movie.name}
        </h2>
        <div className="flex items-center gap-4 mb-6">
          <span className="px-2 py-0.5 border border-gray-500 rounded text-xs text-gray-300 font-bold uppercase">HD</span>
          <span className="text-green-500 font-bold">{Math.round((movie.vote_average || 0) * 10)}% Match</span>
          <span className="text-gray-400 font-medium">{movie.release_date || movie.first_air_date}</span>
        </div>
        <p className="text-lg text-gray-300 mb-8 line-clamp-3 leading-relaxed">
          {movie.overview}
        </p>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-white/90 transition-all transform hover:scale-105">
            <Play className="w-6 h-6 fill-current" />
            Play Now
          </button>
          <button className="flex items-center gap-2 bg-gray-500/30 text-white px-8 py-3 rounded-md font-bold backdrop-blur-md hover:bg-gray-500/40 transition-all border border-white/10">
            <Info className="w-6 h-6" />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
