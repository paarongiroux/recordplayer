import { Router } from "express";
import { play, pause, getStatus } from "./audioplayer";

const router = Router();

router.post("/play", (req, res) => {
    const { track } = req.body;
    if (!track) return res.status(400).json({ error: "track required"});

    // will need to refactor this to play a whole album. will have to constantly queue up the next track...
    play(track);
    res.json({ message: `Playing ${track}`});
});

router.post("/pause", (_req, res) => {
    pause();
    res.json({ message: "Paused" });
});

// I think status will actually be handled via websockets for constant playback updates (maybe every 1s)
router.get("/status", (_req, res) => {
    res.json(getStatus())
});

export default router;