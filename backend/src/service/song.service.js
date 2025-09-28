
const ImageKit  = require('imagekit');
const { default: mongoose } = require('mongoose');





var imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

function uploadFile(file) {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: file.buffer.toString("base64"), 
        fileName: (new mongoose.Types.ObjectId()).toString() || `upload_${Date.now()}.mp3`,
        folder:"Cohort-songs"
      },
      (error, result) => {
        if (error) {
          console.error("ImageKit Upload Error:", error); // 👈 log full error
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
  });
}

module.exports = uploadFile