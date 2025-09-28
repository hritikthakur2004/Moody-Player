require('dotenv').config()
const app = require('./src/app')
const connectToDB = require('./src/db/db')
connectToDB();
console.log("Public Key:", process.env.IMAGEKIT_PUBLIC_KEY);
console.log("Private Key:", process.env.IMAGEKIT_PRIVATE_KEY ? "Loaded" : "Missing");
console.log("URL Endpoint:", process.env.IMAGEKIT_URL_ENDPOINT);


app.listen(3000,()=>{
    console.log("Server is ready ")
})