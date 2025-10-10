const express = require('express')
const multer =  require('multer')
const uploadFile = require('../service/song.service')
const songModel = require('../models/song.model')


const router = express.Router()

const upload = multer({storage:multer.memoryStorage()})

router.post('/song', upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filedata = await uploadFile(req.file);
    console.log(req.body)
    console.log(req.file)

   

    const song = await songModel.create({
      title:req.body.title,
      artist: req.body.artist,
      audio:filedata.url,
      mood:req.body.mood,
      
    })
    console.log(filedata.url)
     console.log("Upload Success:", filedata);
    
    res.status(201).json({
      message: "Song created successfully",
      songs: song
    });
  } catch (error) {
    console.error("Route Upload Error:", error); // 👈 log here too
    res.status(500).json({
      error: error.message || "Unexpected server error",
      details: error
    });
  }
});

router.get("/all-songs", async (req, res) => {
  const all = await songModel.find();
  res.json(all);
});

router.get("/songs", async (req, res) => {
  try {
    const mood = req.query.mood?.toLowerCase(); // handle case sensitivity
    console.log("Mood received:", mood);

    // Fetch songs with that mood
    const songs = await songModel.find({ mood });

    if (songs.length === 0) {
      console.log("No songs found for mood:", mood);
      return res.status(200).json({
        message: `No songs found for mood: ${mood}`,
        songs: []
      });
    }

    res.status(200).json({
      message: "Songs fetched Successfully",
      songs
    });
  } catch (error) {
    console.error("Error fetching songs:", error);
    res.status(500).json({
      message: "Error fetching songs",
      error: error.message
    });
  }
});




module.exports = router