export interface Movie {
  id: number;
  type: 'movie' | 'tv';
  title: string;
  name?: string;
  overview: string;
  poster_path: string;
  backdrop_path?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
}

export interface StreamSource {
  name: string;
  url: string;
}
