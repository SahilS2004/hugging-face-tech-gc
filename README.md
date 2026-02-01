# Tech-GC AI Chat Application

A modern AI chat frontend that connects to Google services (Gmail, Calendar, Keep) via n8n webhooks.

## Features

- 🤖 **AI Chat** - Real-time chat with n8n AI agent
- 🔐 **Google OAuth** - Secure authentication for Gmail, Calendar, Keep
- 📧 **Gmail Integration** - Read, send, and manage emails
- 📅 **Calendar Integration** - View and create events
- 📝 **Keep Integration** - Manage notes and lists

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   Create `.env` file:
   ```
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

## Tech Stack

- React 18 + Vite
- React Router
- Lucide Icons
- Google OAuth 2.0
- n8n Webhooks

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # React contexts (Auth)
├── pages/          # Page components
├── services/       # API services (agent, auth)
└── App.jsx         # Main app entry
```

## License

MIT
