# TelePowerX - AI-Powered Telecom Tower Monitoring

An AI-powered application for monitoring telecom towers and analyzing their data for intelligent recommendations.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The application will be available at `http://localhost:9002`

### Building for Production
```bash
npm run build
```

## 🌐 Deployment on Netlify

### Option 1: Deploy via Netlify UI
1. Push your code to GitHub/GitLab
2. Go to [Netlify](https://netlify.com) and sign in
3. Click "New site from Git"
4. Connect your repository
5. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Click "Deploy site"

### Option 2: Deploy via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

### Environment Variables
Make sure to set these environment variables in Netlify:
- `GOOGLE_AI_API_KEY` - Your Google AI API key
- Any other API keys your application needs

## 🛠️ Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── dashboard/      # Dashboard pages
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── ui/            # UI components (shadcn/ui)
│   └── charts/        # Chart components
├── lib/               # Utility functions
└── ai/                # AI-related code
```

## 🎨 Features

- **Real-time Tower Monitoring**: Monitor telecom towers in real-time
- **AI-Powered Analytics**: Get intelligent recommendations using AI
- **Interactive Dashboard**: Modern, responsive dashboard interface
- **Data Visualization**: Charts and graphs for data analysis
- **Mobile Responsive**: Works on all devices

## 🛡️ Built With

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Genkit AI** - AI integration
- **Firebase** - Backend services

## 📝 License

This project is licensed under the MIT License.
