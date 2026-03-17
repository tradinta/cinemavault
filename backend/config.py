import os
from dotenv import load_dotenv

load_dotenv()

# --- SERVER CONFIG ---
PORT = int(os.getenv("PORT", 8000))
HOST = os.getenv("HOST", "0.0.0.0")

# --- SCRAPER CONFIG ---
TMDB_BASE_URL = "https://www.themoviedb.org"

# --- DOWNLOAD & STREAM RESOLVERS ---
# Replace these with your actual domains or aggregator endpoints
DOWNLOAD_RESOLVER_BASE = os.getenv("DOWNLOAD_RESOLVER_BASE", "https://torrentgalaxy.to/torrents.php?search=")
STREAM_RESOLVER_MODE = os.getenv("STREAM_RESOLVER_MODE", "embed") # 'embed' or 'direct'
