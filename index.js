import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import multer from 'multer';
import {GoogleGenAI} from "@google/genai";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({})

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// async function main() {
//     const response = await ai.models.generateContent({
//         model: process.env.MODEL,
//         contents: "Explain how AI works in a few words",
//     });
//     console.log(response.text);
// }
//
// main();

app.get("/health", async (req, res) => {
    res.status(200).send('OK')
})

app.post('/generate-text', async (req, res) => {

    try {
        const {prompts} = req.body;
        const response = await ai.models.generateContent({
            model: process.env.MODEL,
            contents: prompts,
        });

        res.status(200).send({results: response.text});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }

})

app.post('/generate-from-image', upload.single("image"), async (req, res) => {

    try {
        // cek ada gambar yg di upload
        if (!req.file) {
            return res.status(400).json({error: "No file uploaded"});
        }

        const {prompts} = req.body;
        const imageBase64 = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model: process.env.MODEL,
            contents: [
                {text: prompts || 'explain', type: "text"},
                {inlineData: {data: imageBase64, mimeType: req.file.mimetype}}
            ],
        });

        res.status(200).send({results: response.text});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }

})

app.post('/generate-from-document', upload.single("document"), async (req, res) => {

    try {
        // cek ada file yg di upload
        if (!req.file) {
            return res.status(400).json({error: "No file uploaded"});
        }

        const {prompts} = req.body;
        const docBase64 = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model: process.env.MODEL,
            contents: [
                {text: prompts, type: "text"},
                {inlineData: {data: docBase64, mimeType: req.file.mimetype}}
            ],
        });

        res.status(200).send({results: response.text});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }

})

app.post('/generate-from-audio', upload.single("audio"), async (req, res) => {

    try {
        // cek ada file yg di upload
        if (!req.file) {
            return res.status(400).json({error: "No file uploaded"});
        }

        const {prompts} = req.body;
        const audioBase64 = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model: process.env.MODEL,
            contents: [
                {text: prompts, type: "text"},
                {inlineData: {data: audioBase64, mimeType: req.file.mimetype}}
            ],
        });

        res.status(200).send({results: response.text});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }

})


app.post('/api/chat', async (req, res) => {
    try {
        const {conversation} = req.body;
        if (!Array.isArray(conversation)) {
            throw new Error('No prompts');
        }

        const contents = conversation.map(({role, text}) => ({
            role: role,
            parts: [{text}],
        }));

        const response = await ai.models.generateContent({
            model: process.env.MODEL,
            contents,
            config: {
                temperature: 0.9,
                systemInstruction: process.env.SYSTEM_INSTRUCTION,
            },
        });
        res.status(200).send({results: response.text});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }
})

app.listen(process.env.APP_PORT, () => {
    console.log(`Listening on port ${process.env.APP_PORT}`)
});