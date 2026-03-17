import React, { useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import MovieModal from './components/MovieModal';
import { Search, Play } from 'lucide-react';
import type { Movie } from './types';

const API_BASE = 'http://localhost:8000';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/search?q=${searchTerm}`);
      setResults(response.data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar onSearchClick={() => {}} />
      
      {/* Search-Centric Hero */}
      <div className={`relative flex flex-col items-center justify-center transition-all duration-700 ${results.length > 0 ? 'h-[40vh]' : 'h-[80vh]'}`}>
         <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-b from-[#e50914]/10 via-transparent to-transparent opacity-30" />
         </div>
         
         <div className="relative z-10 text-center px-4 w-full max-w-3xl">
            {!results.length && (
              <h1 className="text-6xl md:text-8xl font-black mb-10 brand tracking-tighter fade-in">
                CINEMAVAULT
              </h1>
            )}
            
            <form onSubmit={handleSearch} className="relative group w-full">
              <input 
                type="text"
                placeholder="Search movies or series..."
                className="w-full bg-white/5 border border-white/10 px-8 py-6 rounded-2xl text-xl focus:outline-none focus:border-[#e50914]/50 focus:bg-white/10 transition-all backdrop-blur-xl shadow-2xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#e50914] rounded-xl hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </button>
            </form>
         </div>
      </div>

      <main className="px-4 md:px-0 max-w-5xl mx-auto pb-32">
        {loading ? (
             <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <div className="w-12 h-12 border-[3px] border-[#e50914] border-t-transparent rounded-full animate-spin" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 animate-pulse">Scraping Web Indices...</span>
             </div>
        ) : (
          results.length > 0 && (
            <div className="space-y-4 fade-in">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-8 border-b border-white/5 pb-4">
                Found {results.length} Discovery Results
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((movie) => (
                  <div 
                    key={`${movie.id}-${movie.type}`} 
                    className="group relative flex bg-white/5 border border-white/5 hover:border-[#e50914]/40 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/10"
                    onClick={() => handleMovieSelect(movie)}
                  >
                    <div className="w-24 md:w-32 aspect-[2/3] shrink-0">
                      <img 
                        src={movie.poster_path} 
                        alt={movie.title}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
                      />
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                       <div>
                          <div className="flex items-center gap-2 mb-2">
                             <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${movie.type === 'tv' ? 'bg-blue-500/20 text-blue-400' : 'bg-[#e50914]/20 text-[#e50914]'}`}>
                                {movie.type === 'tv' ? 'Series' : 'Movie'}
                             </span>
                             <span className="text-[10px] text-gray-500 font-bold">{movie.release_date || '2024'}</span>
                          </div>
                          <h3 className="text-lg md:text-xl font-black leading-tight mb-2 group-hover:text-[#e50914] transition-colors">{movie.title}</h3>
                          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                            {movie.overview || "No overview available for this discovery result."}
                          </p>
                       </div>
                       
                       <div className="flex items-center justify-between mt-4">
                          <button className="flex items-center gap-2 bg-[#e50914] text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg shadow-[#e50914]/20">
                             <Play className="w-3 h-3 fill-current" />
                             Play Now
                          </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </main>

      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      <footer className="px-16 py-12 border-t border-white/5 text-gray-500 text-sm flex justify-between items-center opacity-50 hover:opacity-100 transition-opacity">
        <div>&copy; 2026 Cinemavault &bull; Private Scraping Engine</div>
        <div className="flex gap-8">
          <span>Search. Stream. Download.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
