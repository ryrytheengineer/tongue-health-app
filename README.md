# 👅 Tongue Health AI

A modern React Native/Next.js app for monitoring tongue health using AI-powered analysis. Track your wellness with daily tongue scans and get personalized health insights.

## 🌟 Features

### Core Functionality
- **AI-Powered Analysis**: Advanced tongue image analysis for health insights
- **Daily Health Scoring**: 0-100 scale with color-coded indicators
- **Real-time Camera Capture**: Professional tongue scanning with guide overlay
- **Personalized Insights**: Custom recommendations based on scan results
- **Streak Tracking**: Gamified daily scanning with achievement badges

### User Experience
- **Minimal Onboarding**: Emoji-driven, 4-step setup process
- **Modern UI**: Clean Apple Health-inspired design with 60% clinical, 40% playful tone
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Mobile-first approach with touch-optimized controls

### Privacy & Security
- **Local Processing**: Images analyzed on-device for privacy
- **User Control**: Choose between local or cloud data storage
- **No Medical Claims**: Clear disclaimer about wellness tracking vs. medical diagnosis

## 🎨 Design System

### Brand Colors
- **Primary**: `#00BFA6` (Health-focused teal)
- **Secondary**: `#007AFF` (Trust-building blue)  
- **Accent**: `#FF6B81` (Tongue-themed pink)
- **Background**: Clean white with soft gradients

### Typography
- **Primary**: Geist Sans (modern, clean)
- **Fallbacks**: Inter, DM Sans, SF Pro Display

### UI Philosophy
- Rounded corners and soft shadows
- Subtle animations and micro-interactions
- Color-coded health status (green/yellow/red)
- Emoji integration for playful touch

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser with camera access

### Installation

```bash
# Clone the repository
git clone https://github.com/ryrytheengineer/tongue-health-app.git
cd tongue-health-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📱 App Flow

### 1. Onboarding
- Welcome screen with app explanation
- How it works demonstration  
- Privacy & security information
- Camera permission request

### 2. Home Screen
- Daily scan CTA button
- Last scan results summary
- Health score progress bar
- Quick stats (streak, weekly average)
- Rotating daily tips

### 3. Camera Screen
- Live camera preview
- Tongue positioning guide overlay
- Capture guidelines and tips
- Professional capture controls

### 4. Results Screen
- Health score with color coding
- Detailed analysis insights
- Lifestyle recommendations
- Save and share options

### 5. Navigation
- Bottom tab bar with 5 sections:
  - Home 🏠
  - History 📊 
  - **Scan** 📷 (primary CTA)
  - Learn 📚
  - Profile 👤

## 🛠 Technical Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom component library
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React hooks + localStorage
- **Camera**: Web APIs (getUserMedia)

## 🔮 Future Enhancements

### Phase 2 Features
- **History & Trends**: Detailed scan timeline with comparison views
- **Educational Content**: Micro-articles on oral health, TCM, wellness
- **Profile & Settings**: User customization and preferences
- **Advanced Gamification**: Badges, achievements, challenges

### Phase 3 Features
- **AI Improvements**: Enhanced analysis accuracy
- **Health Integrations**: Apple Health, Google Fit connectivity  
- **Social Features**: Anonymous community insights
- **Subscription Model**: Premium features and detailed analysis

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@tonguehealthai.com or open an issue on GitHub.

---

**Disclaimer**: This app is for wellness tracking only and does not provide medical diagnosis. Always consult healthcare professionals for medical concerns.