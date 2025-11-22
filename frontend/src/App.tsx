import { useState } from 'react'
import recordPlayer from './assets/record_player.png'
import library from './data/library.json'
import './App.css'

interface Album {
  title: string;
  artist: string;
  cover: string;
}

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      <div className="digital-display">
        <div className="display-screen">
          <div className="display-text">
            <div className="song-name">1. I Knew You'd Remember</div>
            <div className="album-artist">
              <span className="album-name">Lovely Gold</span>
              <span className="separator"> • </span>
              <span className="artist-name">Michael Yonkers</span>
            </div>
          </div>
        </div>
        <button 
            className="play-pause-btn" 
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          ⏮
        </button>
        <button 
            className="play-pause-btn" 
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
        <button 
            className="play-pause-btn" 
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          ⏭
        </button>
      </div>
      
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
            <div key={index} className="album">
              <img src={album.cover} alt={`${album.title} cover`} className="album-cover" />
              <div className="album-info">
                <h3>{album.title}</h3>
                <p>{album.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
