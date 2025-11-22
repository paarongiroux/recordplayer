let currentTrack: string | null = null;
let isPlaying = false;

// so what I'll try and do tonight is get it set up to work on my local machine.
// should read the num files in music/albumname, play 001.mp3 then queue up 002.mp3
// need to keep some state here. about what song and what track is playing.
// I guess the songs will be mp3 files stored locally on the server
// with some file structure
// then the audioplayer can check how many songs are in the queue


export function play(track: string) {
    currentTrack = track;
    isPlaying = true;

    // will have to actually implement playing audio
    console.log(`Playing track: ${track}`);
}

export function pause() {
    isPlaying = false;

    // send pause signal to audio process
    console.log("Paused");
}

export function getStatus() {
    return {
        currentTrack,
        isPlaying
    }
};