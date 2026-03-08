# Jejak Kuliner Chatbot with Gemini AI

A modern AI-powered chatbot built with Gemini AI that specializes in discussing traditional food and cuisine. The chatbot responds in Indonesian and features a clean, responsive UI with real-time typing indicators.

## Features

- 🤖 **AI-Powered Conversations** - Powered by Google's Gemini AI
- 💬 **Real-time Chat** - Interactive chat interface with message history
- ✨ **Modern UI** - Clean, gradient-based design with smooth animations
- 🔤 **Markdown Support** - Renders bold, italic, code, and line breaks
- ⏳ **Typing Indicator** - Animated dots while AI is thinking
- 🌐 **Responsive Design** - Works on desktop and mobile devices
- 🇮🇩 **Indonesian Language** - Configured to respond in Indonesian

## Tech Stack

- **Backend**: Node.js, Express.js
- **AI**: Google Gemini AI (`@google/genai`)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Environment**: dotenv
- **CORS**: Enabled for cross-origin requests

## Project Structure

```
bot-ai/
├── index.js              # Main backend server with API endpoints
├── package.json          # Project dependencies
├── .env.sample           # Environment variables template
├── public/
│   ├── index.html        # Frontend HTML structure
│   ├── style.css         # Modern UI styling
│   └── script.js         # Frontend chat logic
└── README.md             # This file
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check endpoint |
| `/api/chat` | POST | Main chat endpoint (conversation history) |
| `/generate-text` | POST | Text generation (single prompt) |
| `/generate-from-image` | POST | Image-based content generation |
| `/generate-from-document` | POST | Document-based content generation |
| `/generate-from-audio` | POST | Audio-based content generation |

## How to Run

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn
- A valid Google Gemini API key

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd bot-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.sample .env
   ```

4. **Configure environment variables**
   
   Open `.env` and fill in the following:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   MODEL=gemini-2.0-flash
   APP_PORT=3000
   SYSTEM_INSTRUCTION=jawab hanya menggunakan bahasa indonesia
   ```

   - **GEMINI_API_KEY**: Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - **MODEL**: Specify the Gemini model (e.g., `gemini-2.0-flash`, `gemini-pro`)
   - **APP_PORT**: Port number for the server (default: 3000)
   - **SYSTEM_INSTRUCTION**: Custom instruction for the AI behavior

5. **Start the server**
   ```bash
   node index.js
   ```

6. **Open in browser**
   
   Navigate to: `http://localhost:3000`

## Usage

1. Open the chatbot in your browser
2. Type your message in the input field
3. Press **Send** or hit Enter
4. Wait for the AI response (typing indicator will show)
5. Continue the conversation with follow-up questions

## Conversation Flow

The chatbot maintains conversation history, allowing for contextual responses:

```
User: "Apa itu rendang?"
Bot: "Rendang adalah..."
User: "Bagaimana cara membuatnya?"  <- Bot understands this refers to rendang
```

## Customization

### Change AI Personality

Modify the `systemInstruction` in `index.js`:

```javascript
config: {
    temperature: 0.9,
    systemInstruction: 'Your custom instruction here',
},
```

### Adjust UI Colors

Edit the gradient colors in `public/style.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## Troubleshooting

- **API Key Error**: Ensure your `GEMINI_API_KEY` is valid and has no extra spaces
- **Port Already in Use**: Change `APP_PORT` to a different port (e.g., 3001, 8080)
- **CORS Issues**: The server already has CORS enabled; check your browser console for details
- **Model Not Found**: Verify the `MODEL` name matches available Gemini models

