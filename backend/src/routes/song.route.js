const express = require('express')
const multer =  require('multer')
const uploadFile = require('../service/song.service')
const songModel = require('../models/song.model')
const song = require('../models/song.model')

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
router.get('/song',async(req,res)=>{
  const {mood} = req.query;
  const songs = await songModel.find({
    mood:mood
  })
  res.status(201).json({
    message:"Songs fetched Successfully",
    songs
  })
})



module.exports = router