import React, { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";
import { Music } from "lucide-react";
import axios from "axios";

import "./Facial.css";

export default function FacialExpression({ setSongs }) {
  const videoRef = useRef();
  const canvasRef = useRef();
  const loadModels = async () => {
    const MODEL_URL = "/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    startVideo();
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Error accessing webcam:", err));
  };

  async function detectMood() {
    if (!videoRef.current) return;

    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    let mostProbableExpression = 0;
    let mood = "";

    if (!detections || detections.length == 0) {
      console.log("no face detected");
      return;
    }

    for (const expression of Object.keys(detections[0].expressions)) {
      if (detections[0].expressions[expression] > mostProbableExpression) {
        mostProbableExpression = detections[0].expressions[expression];
        mood = expression;
      }
      console.log(mood);
    }

    try {
      const response = await axios.get(
        `http://localhost:3000/songs?mood=${mood}`
      );
      console.log(response.data);
      setSongs(response.data.songs);
    } catch (error) {
      console.error("API request failed:", error.message);
      alert("Server is not responding. Please try again later.");
    }
  }

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  return (
    <div className="mood-detect flex flex-col gap-7">
      <header className="border-b   text-white backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
              <Music className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl text-purple-500 font-semibold">
                Moody Player
              </h1>
              <p className="text-sm text-muted-foreground">
                AI-Powered Music Experience
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2"></div>
        </div>
      </header>
      <div className=" video w-110  flex-col   ">
        <video ref={videoRef} autoPlay muted className="user" />

        <button
          className="  px-6 py-2 mt-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 
             text-white  font-semibold shadow-md hover:shadow-lg 
             hover:from-purple-700 hover:to-indigo-700 
             active:scale-95 transition-all duration-200  "
          onClick={detectMood}
        >
          Detect Mood
        </button>
      </div>
    </div>
  );
}
