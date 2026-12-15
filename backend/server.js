// import OpenAI from "openai";
// import "dotenv/config";

// const client = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
//     baseURL: "https://api.groq.com/openai/v1"
// });

// const response = await client.responses.create({
//     input: "how are you",
//     model: "openai/gpt-oss-20b"
// });

// console.log(response.output_text);

import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes)

app.listen(PORT, (req, res) => {
    console.log(`server running on ${PORT}`);
    connectDB();
});

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("successfully to connected to db")
    } catch (err) {
        console.log("failed to connnect db", error);
    }
}

// app.post("/test", async(req, res) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "content-type": "Application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "openai/gpt-oss-20b",
//             messages: [{
//                 role: "user",
//                 content: req.body.message
//             }]
//         })
//     }

//     try {
//         const response = await fetch("https://api.groq.com/openai/v1/chat/completions", options);
//         const data = await response.json();
//         // console.log(data.choices[0].message.content);
//         res.send(data.choices[0].message.content);

//     } catch (err) {
//         console.log(err);
//     }
// })

