import { Router } from "express";
import { play, pause, nextTrack, prevTrack } from "./audioplayer";

const router = Router();

router.post("/play", async (req, res) => {
    const { track } = req.body;
    if (!track) return res.status(400).json({ error: "track required"});

    // will need to refactor this to play a whole album. will have to constantly queue up the next track...
    await play(track);
    res.json({ message: `Playing ${track}`});
});

router.post("/pauseUnpause", (_req, res) => {
    pause();
    res.json({ message: "Paused" });
});

router.post("/next", (_req, res) => {
    nextTrack();
    res.json({ message: "Next track" });
});

router.post("/prev", (_req, res) => {
    prevTrack();
    res.json({ message: "Previous track" });
});
// I think status will actually be handled via websockets for constant playback updates (maybe every 1s)
// router.get("/status", (_req, res) => {
//     res.json(getStatus())
// });

export default router;