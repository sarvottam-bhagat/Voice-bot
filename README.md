# Conversational Me - Voice Bot Application

A modern, interactive voice bot application that enables natural conversations through speech recognition and text-to-speech technology. Built with React, TypeScript, and powered by OpenAI's GPT-4 model.

## 🎯 Features

- **Voice Recognition**: Real-time speech-to-text conversion using Web Speech API
- **Text-to-Speech**: Natural AI responses with speech synthesis
- **Conversational AI**: Powered by OpenAI GPT-4 with a personalized personality
- **Modern UI**: Beautiful, responsive interface built with shadcn/ui components
- **Real-time Chat**: Live conversation history with visual indicators
- **Cross-browser Support**: Works on modern browsers with speech recognition support

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching
- **Lucide React** - Beautiful icons

### Backend
- **Supabase** - Backend-as-a-Service platform
- **Deno** - Runtime for Supabase Edge Functions
- **OpenAI API** - GPT-4 model for conversational AI

### UI Components
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Form handling
- **Sonner** - Toast notifications
- **Next Themes** - Theme management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn or bun
- Supabase account
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd conversational-me
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Set up environment variables (see Configuration section)

4. **Configure OpenAI API**
   - Get your OpenAI API key
   - Add it to your Supabase project secrets as `OPEN_API_KEY`

5. **Deploy Supabase Functions**
   ```bash
   supabase functions deploy voice-chat
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Supabase Setup

1. **Create a new Supabase project**
2. **Set up the Edge Function**:
   - The `voice-chat` function is located in `supabase/functions/voice-chat/`
   - Deploy using: `supabase functions deploy voice-chat`
3. **Add OpenAI API Key**:
   - In your Supabase dashboard, go to Settings > Edge Functions
   - Add `OPEN_API_KEY` as a secret with your OpenAI API key

## 🎮 Usage

1. **Open the application** in a modern browser (Chrome, Firefox, Safari)
2. **Allow microphone permissions** when prompted
3. **Click the microphone button** to start listening
4. **Speak your question** - the app will transcribe your speech
5. **Listen to the AI response** - the bot will speak back to you
6. **View conversation history** in the chat interface

### Example Questions

- "What should I know about your life story?"
- "What's your number one superpower?"
- "What areas do you want to grow in?"
- "What misconceptions do people have about you?"
- "How do you push your boundaries?"

## 🏗️ Project Structure

```
conversational-me/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── VoiceBot.tsx    # Main voice bot component
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── integrations/       # Third-party integrations
│       └── supabase/       # Supabase client setup
├── supabase/
│   ├── functions/          # Edge Functions
│   │   └── voice-chat/     # AI chat function
│   └── config.toml         # Supabase configuration
├── public/                 # Static assets
└── package.json           # Dependencies and scripts
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Compatibility

The application requires browsers with Web Speech API support:

- ✅ Chrome 25+
- ✅ Firefox 44+
- ✅ Safari 14.1+
- ✅ Edge 79+

## 🤖 AI Personality

The voice bot has a carefully crafted personality with:

- **Creative problem-solving** approach
- **Pattern recognition** as a core strength
- **Growth mindset** with specific areas for improvement
- **Authentic communication** style
- **Collaborative** nature despite thoughtful demeanor

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The app can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for the GPT-4 API
- [Supabase](https://supabase.com/) for the backend infrastructure
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for the icon set

## 📞 Support

If you have any questions or need help, please:
1. Check the [Issues](../../issues) page
2. Create a new issue if your problem isn't already reported
3. Provide detailed information about your environment and the issue

---

**Built with ❤️ using modern web technologies**