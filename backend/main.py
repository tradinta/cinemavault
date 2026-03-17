from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Cinemavault API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from bot import bot

@app.get("/trending")
async def get_trending():
    # Return empty as requested, or just few placeholders
    return []

@app.get("/search")
async def search_movies(q: str):
    return bot.scrape_search(q)

@app.get("/tv/{tv_id}")
async def get_tv_details(tv_id: int):
    return bot.get_tv_details(tv_id)

@app.get("/stream/{item_id}")
async def get_stream_links(item_id: int, type: str = "movie", s: int = 1, e: int = 1):
    return {"sources": bot.get_stream_links(item_id, type, s, e)}

@app.get("/download/{item_id}")
async def get_download_links(item_id: int, type: str = "movie", s: int = None, e: int = None):
    return {"links": bot.get_download_links(item_id, type, s, e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
