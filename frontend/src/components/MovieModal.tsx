import React, { useState, useEffect } from 'react';
import { X, Play, Download } from 'lucide-react';
import axios from 'axios';
import type { Movie, StreamSource } from '../types';

const API_BASE = 'http://localhost:8000';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieModal: React.FC<MovieModalProps> = ({ movie, onClose }) => {
  const [sources, setSources] = useState<StreamSource[]>([]);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [isTv] = useState(movie.type === 'tv');
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);
  const [showDetails, setShowDetails] = useState<any>(null);

  useEffect(() => {
    const fetchMeta = async () => {
      if (isTv) {
        try {
          const res = await axios.get(`${API_BASE}/tv/${movie.id}`);
          setShowDetails(res.data);
        } catch (e) { console.error(e); }
      }
      fetchSources();
    };
    fetchMeta();
  }, [movie.id, isTv, season, episode]);

  const fetchSources = async () => {
    try {
      const url = isTv 
        ? `${API_BASE}/stream/${movie.id}?type=tv&s=${season}&e=${episode}`
        : `${API_BASE}/stream/${movie.id}?type=movie`;
      const res = await axios.get(url);
      setSources(res.data.sources);
      if (res.data.sources.length > 0) setSelectedSource(res.data.sources[0].url);
    } catch (e) {
      console.error("Error fetching sources:", e);
    }
  };

  const handleDownloadSeason = async () => {
    try {
      const res = await axios.get(`${API_BASE}/download/${movie.id}?type=tv&s=${season}`);
      if (res.data.links && res.data.links.length > 0) {
        window.open(res.data.links[0].url, '_blank');
      }
    } catch (e) {
      console.error("Download error:", e);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-8 animate-fadeIn">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-3xl" onClick={onClose} />
      
      <div className="relative w-full max-w-7xl bg-[#0a0a0a] md:rounded-3xl overflow-hidden border border-white/5 shadow-2xl flex flex-col max-h-screen md:max-h-[95vh]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 bg-black/40 hover:bg-[#e50914] rounded-full transition-all backdrop-blur-md border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {/* Hero Video Section */}
          <div className="relative aspect-video w-full bg-black ring-1 ring-white/10 shadow-[0_0_100px_rgba(229,9,20,0.1)]">
            {selectedSource ? (
              <iframe 
                src={selectedSource} 
                className="w-full h-full"
                allowFullScreen
                frameBorder="0"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#050505]">
                <div className="w-10 h-10 border-2 border-[#e50914] border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            
            {/* Minimal Overlay when not full screen */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-2">
                  {movie.title}
                </h2>
                <div className="flex items-center gap-3 opacity-60 text-xs font-bold tracking-widest uppercase">
                  <span>{movie.release_date || '2024'}</span>
                  <span className="w-1 h-1 bg-white rounded-full" />
                  <span>{isTv ? 'Series' : 'Movie'}</span>
                </div>
            </div>
          </div>

          <div className="p-8 md:p-16 flex flex-col md:flex-row gap-12">
            <div className="flex-1 space-y-8">
                {isTv && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Season</label>
                       <select 
                         className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#e50914] transition-colors appearance-none"
                         value={season}
                         onChange={(e) => setSeason(Number(e.target.value))}
                       >
                         {[...Array(showDetails?.seasons_count || 1)].map((_, i) => (
                           <option key={i+1} value={i+1}>Season {i+1}</option>
                         ))}
                       </select>
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Episode</label>
                       <select 
                         className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#e50914] transition-colors appearance-none"
                         value={episode}
                         onChange={(e) => setEpisode(Number(e.target.value))}
                       >
                         {[...Array(showDetails?.episodes_per_season || 24)].map((_, i) => (
                           <option key={i+1} value={i+1}>Episode {i+1}</option>
                         ))}
                       </select>
                    </div>
                    <div className="flex items-end">
                      <button 
                        onClick={handleDownloadSeason}
                        className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-[#e50914] px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-white/10 group"
                      >
                        <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                        Get Season
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#e50914]">Overview</h3>
                  <p className="text-xl text-gray-400 leading-[1.6] font-medium">
                    {movie.overview}
                  </p>
                </div>
            </div>

            <div className="w-full md:w-80 space-y-6">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                   <h4 className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-6">Playback Issues?</h4>
                   <div className="space-y-3">
                     {sources.map((s) => (
                       <button
                         key={s.name}
                         onClick={() => setSelectedSource(s.url)}
                         className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all scale-95 hover:scale-100 ${
                           selectedSource === s.url 
                           ? 'bg-[#e50914] border-[#e50914] text-white shadow-lg shadow-[#e50914]/20' 
                           : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                         }`}
                       >
                         <div className={`p-2 rounded-lg ${selectedSource === s.url ? 'bg-white/20' : 'bg-white/10'}`}>
                           {s.name.includes('Download') ? <Download className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                         </div>
                         <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-wider">{s.name}</span>
                            <span className="block text-[10px] opacity-60">Stable Server</span>
                         </div>
                       </button>
                     ))}
                   </div>
                </div>

                <div className="text-center">
                    <button className="text-[10px] font-bold text-gray-600 uppercase tracking-widest hover:text-white transition-colors">
                      Report Broken Link
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
