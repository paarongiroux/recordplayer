import { spawn, ChildProcessWithoutNullStreams } from "child_process";
import path from "path";
import fs from "fs";
import { start } from "repl";
import dotenv from "dotenv";

let currentTrack: string | null = null;
let isPlaying = false;
let trackQueue: string[] = [];
let currentIndex = 0;
let mpg123: ChildProcessWithoutNullStreams | null = null;
let isChangingAlbum = false; // Flag to prevent race condition

// so what I'll try and do tonight is get it set up to work on my local machine.
// should read the num files in music/albumname, play 001.mp3 then queue up 002.mp3
// need to keep some state here. about what song and what track is playing.
// I guess the songs will be mp3 files stored locally on the server
// with some file structure
// then the audioplayer can check how many songs are in the queue

dotenv.config();

const MUSIC_DIR = process.env.MUSIC_DIR
    ? path.resolve(process.env.MUSIC_DIR)
    : path.join(__dirname, "music");
// so, need to get albumDir from json file Directory field
export function loadAlbum(albumDir: string) {
    // need to set this up with dotenv files for dev / pi
    const dir = path.join(MUSIC_DIR, albumDir);
    trackQueue.length = 0;

    const files = fs.readdirSync(dir);

    files
        .filter(file => file.toLowerCase().endsWith(".mp3"))
        .sort()
        .forEach(file => {
            trackQueue.push(path.join(dir, file));
        });
    currentIndex = 0;
}

export async function play(album: string) {
    isChangingAlbum = true; // Set flag to ignore nextTrack calls
    loadAlbum(album);

    pause();

    if (mpg123) {
        mpg123.removeAllListeners(); // Clean up event listeners
        mpg123.kill();
        mpg123 = null;
    }

    mpg123 = spawn("mpg123", ["-R"]); // remote control mode

    mpg123.stdout.on("data", data => {
        const msg = data.toString();
        // console.log("mpg123:", msg.trim());
        // Detect end of track
        if (msg.includes("@P 0") && !isChangingAlbum) {
            nextTrack();
        }
    });

    startTrack();
    isChangingAlbum = false; // Clear flag after starting new track
}

function startTrack() {
    const filePath = trackQueue[currentIndex];
    if (!filePath) return;

    console.log("Playing:", filePath);
    currentTrack = filePath;
    isPlaying = true;

    mpg123.stdin.write(`LOAD ${filePath}\n`);
}

export function nextTrack() {
    if (!isPlaying) return;
    currentIndex++;
    if (currentIndex < trackQueue.length) {
        startTrack();
    } else {
        console.log("Album finished.");
        currentTrack = null;
        isPlaying = false;
    }
}

export function prevTrack() {
    if (!isPlaying) return;
    if (currentIndex > 0) {
        currentIndex--;
        startTrack();
    } else if (currentIndex === 0) {
        startTrack();
    }
}

export function pause() {
    if (mpg123) {
        isPlaying = !isPlaying;
        mpg123.stdin.write(`PAUSE\n`); // toggles pause state
        console.log("Paused");
    }
}

export function resume() {
    if (mpg123) {
        isPlaying = true;
        mpg123.stdin.write(`PAUSE\n`); // same command toggles pause
        console.log("Resumed");
    }
}