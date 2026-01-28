# AI Video Generator

Transform Claude AI into a powerful video generator using custom prompts and Remotion rendering.

## 🚀 Quick Start

### 1. Setup Claude AI Project
1. Go to Claude AI → Projects → New Project
2. Name: `Video Generator`
3. Copy content from `claude-prompt.md` into project instructions

### 2. Install Dependencies
```bash
npm install
```

### 3. Generate & Render Video
1. Ask Claude: "Create a 5-second countdown with neon effects"
2. Save TSX code as `my-video.tsx`
3. Render:
```bash
copy my-video.tsx src\index.tsx
npx remotion render src/index.tsx Video my-video.mp4
```

## 📁 Project Structure
```
video-generator/
├── src/                    # Source files for rendering
├── templates/              # Pre-built video templates
├── claude-prompt.md        # Special prompt for Claude AI
├── package.json           # Dependencies
└── README.md              # This file
```

## 🎬 Available Templates

- **YouTube Subscribe** - Animated subscribe button
- **Logo Reveal** - Professional logo animation
- **iOS Notification** - Mobile notification slide
- **Data Visualization** - Animated charts
- **Neural Network** - AI visualization
- **Neon Countdown** - Glowing timer

## 🛠️ Requirements

- Node.js 16+
- npm or yarn
- Claude AI account

## 📖 Documentation

See `EXAMPLES.md` for detailed template usage and customization options.

## 🎯 What You Can Create

- Motion graphics
- Explainer videos
- Intro/outro animations
- Logo reveals
- Data visualizations
- Social media content
- And much more!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use for personal and commercial projects.