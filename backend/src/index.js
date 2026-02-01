import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

// System prompt for the AI assistant
const SYSTEM_PROMPT = `You are a helpful AI assistant for managing Gmail, Google Calendar, and Google Keep and also answer user basic questions.

You can help users with:
- Reading and managing emails
- Creating and viewing calendar events
- Managing notes and to-do lists

Be concise, friendly, and helpful. If the user asks about specific emails, events, or notes, 
let them know you can help once they connect their Google services.

Always respond in a conversational, natural way.`;

// Chat endpoint
app.post('/chat', async (req, res) => {
    try {
        const { message, user_message } = req.body;
        const userQuery = user_message || message;

        if (!userQuery) {
            return res.status(400).json({ error: 'No message provided' });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: 'GEMINI_API_KEY not configured',
                output: {
                    summary: 'Please configure your Gemini API key in backend/.env'
                }
            });
        }

        console.log(`📨 Received: "${userQuery}"`);

        // Call Gemini
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const chat = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: SYSTEM_PROMPT }]
                },
                {
                    role: 'model',
                    parts: [{ text: 'I understand. I am ready to help with Gmail, Calendar, and Keep tasks.' }]
                }
            ]
        });

        const result = await chat.sendMessage(userQuery);
        const response = result.response.text();

        console.log(`✅ Response: ${response.substring(0, 100)}...`);

        res.json({
            output: {
                summary: response,
                user_query: userQuery
            }
        });

    } catch (error) {
        console.error('❌ Error:', error.message);
        res.status(500).json({
            error: error.message,
            output: {
                summary: `Error: ${error.message}`
            }
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        gemini_configured: !!process.env.GEMINI_API_KEY
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
    console.log(`📡 Chat endpoint: http://localhost:${PORT}/chat`);
    console.log(`🔑 Gemini API Key: ${process.env.GEMINI_API_KEY ? '✓ Configured' : '✗ Not set'}`);
});

export default app;
