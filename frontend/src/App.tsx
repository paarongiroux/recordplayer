import { useState } from 'react'
import recordPlayer from './assets/record_player.png'
import library from './data/library.json'
import './App.css'

interface Album {
  title: string;
  artist: string;
  cover: string;
  directory: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleAlbumClick = async (directory: string) => {
    try {
      const response = await fetch(`${API_URL}/play`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ track: directory }),
      });
      
      if (!response.ok) {
        console.error('Failed to play album:', response.statusText);
      }
    } catch (error) {
      console.error('Error sending play request:', error);
    }
  };

  const handlePrev = async () => {
    try {
      await fetch(`${API_URL}/prev`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Error sending previous track request:', error);
    }
  };

  const handlePlayPause = async () => {
    try {
      await fetch(`${API_URL}/pauseUnpause`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Error sending previous track request:', error);
    }
  };

  const handleNext = async () => {
    try {
      await fetch(`${API_URL}/next`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Error sending previous track request:', error);
    }
  };

  return (
    <>
      <div className="record-player-background">
        <img src={recordPlayer} className="logo" alt="Record Player" />
      </div>
      <div className="content">
        <div>
          {/* <p>Currently Playing: </p> */}
          
        </div>
        <div className="library">
          <div>
            {/* <h2>Library</h2> */}
          </div>
          {library.map((album: Album, index: number) => (
            <div 
              key={index} 
              className="album"
              onClick={() => handleAlbumClick(album.directory)}
              style={{ cursor: 'pointer' }}
            >
              <img src={album.cover} alt={`${album.title} cover`} className="album-cover" />
              <div className="album-info">
                <h3>{album.title}</h3>
                <p>{album.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bottom-nav">
        <button 
          className="nav-btn" 
          onClick={handlePrev}
          aria-label="Previous track"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M9.195 18.44c1.25.714 2.805-.189 2.805-1.629v-2.34l6.945 3.968c1.25.715 2.805-.188 2.805-1.628V8.69c0-1.44-1.555-2.343-2.805-1.628L12 11.029v-2.34c0-1.44-1.555-2.343-2.805-1.628l-7.108 4.061c-1.26.72-1.26 2.536 0 3.256l7.108 4.061Z" />
          </svg>

        </button>
        <button 
          className="nav-btn play-pause" 
          onClick={handlePlayPause}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M15 6.75a.75.75 0 0 0-.75.75V18a.75.75 0 0 0 .75.75h.75a.75.75 0 0 0 .75-.75V7.5a.75.75 0 0 0-.75-.75H15ZM20.25 6.75a.75.75 0 0 0-.75.75V18c0 .414.336.75.75.75H21a.75.75 0 0 0 .75-.75V7.5a.75.75 0 0 0-.75-.75h-.75ZM5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v8.122c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256L5.055 7.061Z" />
          </svg>
        </button>
        <button 
          className="nav-btn" 
          onClick={handleNext}
          aria-label="Next track"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v8.122c0 1.44 1.555 2.343 2.805 1.628L12 14.471v2.34c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256l-7.108-4.061C13.555 6.346 12 7.249 12 8.689v2.34L5.055 7.061Z" />
          </svg>

        </button>
      </div>
    </>
  )
}

export default App
