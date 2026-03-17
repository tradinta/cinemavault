import requests
from bs4 import BeautifulSoup
import re

class MovieSearchBot:
    def __init__(self):
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        }
        self.base_url = "https://www.themoviedb.org"

    def scrape_trending(self):
        url = f"{self.base_url}/trending/movie/day"
        response = requests.get(url, headers=self.headers)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        movies = []
        for card in soup.select('.item.poster.card'):
            title_tag = card.select_one('.title h2 a')
            img_tag = card.select_one('img')
            
            if title_tag and img_tag:
                movie_id_match = re.search(r'/movie/(\d+)', title_tag['href'])
                movie_id = movie_id_match.group(1) if movie_id_match else "0"
                
                movies.append({
                    "id": int(movie_id),
                    "title": title_tag.text.strip(),
                    "poster_path": img_tag.get('data-src') or img_tag.get('src'),
                    "overview": card.select_one('.overview p').text.strip() if card.select_one('.overview p') else "",
                    "vote_average": 7.5, # Placeholder for scraped rating
                    "release_date": "2024"
                })
        return movies

    def scrape_search(self, query):
        url = f"{self.base_url}/search?query={query}" # TMDB Search
        response = requests.get(url, headers=self.headers)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        results = []
        for card in soup.select('.card.v4.tight'):
            title_tag = card.select_one('.title h2')
            img_tag = card.select_one('img')
            link_tag = card.select_one('.image a')
            
            if title_tag and img_tag and link_tag:
                href = link_tag['href']
                is_tv = '/tv/' in href
                # Match /movie/123-title or /tv/123-title or just /movie/123
                id_match = re.search(r'/(movie|tv)/(\d+)', href)
                item_id = int(id_match.group(2)) if id_match else 0
                
                # If ID is 0, try to find it in the link title or other attributes
                if item_id == 0:
                     id_match_alt = re.search(r'/(\d+)', href)
                     item_id = int(id_match_alt.group(1)) if id_match_alt else 0

                results.append({
                    "id": item_id,
                    "type": "tv" if is_tv else "movie",
                    "title": title_tag.text.strip(),
                    "poster_path": img_tag.get('data-src') or img_tag.get('src') or img_tag.get('data-fallback-src'),
                    "overview": card.select_one('.overview p').text.strip() if card.select_one('.overview p') else "",
                    "release_date": card.select_one('.release_date').text.strip() if card.select_one('.release_date') else ""
                })
        return results

    def get_tv_details(self, tv_id):
        # We'd ideally scrape TMDB TV page for seasons/episodes
        # For MVP, we'll return a structure the frontend can use to generate links
        return {
            "id": tv_id,
            "seasons_count": 5, # Placeholder: In a real bot, we'd scrape this
            "episodes_per_season": 12 
        }

    def get_stream_links(self, item_id, item_type="movie", season=1, episode=1):
        if item_type == "movie":
            return [
                {"name": "Server 1 (Stream)", "url": f"https://vidsrc.to/embed/movie/{item_id}"},
                {"name": "Server 2 (Download)", "url": f"https://www.2embed.cc/embed/{item_id}"}
            ]
        else:
            return [
                {"name": "Server 1 (Stream)", "url": f"https://vidsrc.to/embed/tv/{item_id}/{season}/{episode}"},
                {"name": "Server 2 (Download)", "url": f"https://www.2embed.cc/embed/tv/{item_id}/{season}/{episode}"}
            ]

    def get_download_links(self, item_id, item_type="movie", season=None, episode=None):
        # In production, you would either:
        # A) Use a Debrid API (Real-Debrid / All-Debrid)
        # B) Redirect to a Public Torrent/Direct Index
        # C) Use your own private file-server logic
        
        from .config import DOWNLOAD_RESOLVER_BASE
        
        # For this MVP, we redirect to a search index with the ID/Title
        if item_type == "movie":
            search_url = f"{DOWNLOAD_RESOLVER_BASE}{item_id}"
            return [{"name": "Search Direct Downloads", "url": search_url}]
        else:
            if season and episode:
                 return [{"name": f"S{season}E{episode} Search", "url": f"{DOWNLOAD_RESOLVER_BASE}{item_id}+s{season}e{episode}"}]
            return [{"name": f"Full Season {season} Search", "url": f"{DOWNLOAD_RESOLVER_BASE}{item_id}+season+{season}"}]

# Simple instantiation
bot = MovieSearchBot()
