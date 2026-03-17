import React, { useState } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import axios from 'axios';
import type { Movie } from '../types';

interface SearchOverlayProps {
  onClose: () => void;
  onSelectMovie: (movie: Movie) => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ onClose, onSelectMovie }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setQuery(q);
    if (q.length > 2) {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8000/search?q=${q}`);
        setResults(response.data);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    } else {
      setResults([]);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl fade-in flex flex-col p-8 md:p-16">
      <div className="flex items-center justify-between mb-12">
        <div className="flex-1 max-w-3xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input 
            type="text"
            autoFocus
            placeholder="Search for movies, TV shows..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-14 pr-6 text-xl focus:outline-none focus:border-red-600 transition-colors"
            value={query}
            onChange={handleSearch}
          />
          {loading && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-red-600 animate-spin" />}
        </div>
        <button onClick={onClose} className="p-4 hover:bg-white/5 rounded-full transition-colors">
          <X className="w-8 h-8" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {results.map((movie) => (
              <div 
                key={movie.id} 
                className="cursor-pointer group"
                onClick={() => onSelectMovie(movie)}
              >
                <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2 relative shadow-2xl">
                  <img 
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm font-medium text-gray-300 group-hover:text-white truncate">{movie.title}</p>
              </div>
            ))}
          </div>
        ) : query.length > 2 && !loading ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No results found for "{query}"</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SearchOverlay;
