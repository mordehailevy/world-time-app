# 🌍 World Time App

A modern, professional world clock application built with React, TypeScript, and Vite. View real-time information for major cities around the globe with beautiful city landmark images.

## ✨ Features

- 🕐 **Real-time Clock Display** - See current time for 10 major cities worldwide
- 🏙️ **Beautiful City Images** - High-quality landmark photos from Wikimedia Commons
- 📱 **Fully Responsive** - Perfect experience on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Built with Vite for instant load times
- 🎨 **Modern UI/UX** - Professional gradient design with smooth animations
- ♿ **Accessible** - WCAG compliant with proper ARIA labels
- 🔄 **Auto-refresh** - Time updates every 30 seconds automatically

## 🏙️ Supported Cities

- Tel Aviv 🇮🇱
- London 🇬🇧
- New York 🇺🇸
- Tokyo 🇯🇵
- Paris 🇫🇷
- Sydney 🇦🇺
- Los Angeles 🇺🇸
- Berlin 🇩🇪
- Mumbai 🇮🇳
- São Paulo 🇧🇷

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd world-time-app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool
- **React Router 7** - Navigation
- **CSS3** - Modern styling with gradients and animations

## 📁 Project Structure

```
world-time-app/
├── public/
│   └── images/          # City landmark images
├── src/
│   ├── pages/
│   │   ├── Home.tsx     # Main grid view
│   │   ├── CityDetails.tsx  # Individual city time
│   │   └── About.tsx    # About page
│   ├── data/
│   │   └── cities.ts    # City configuration
│   ├── App.tsx          # Root component
│   ├── App.css          # Global styles
│   └── main.tsx         # Entry point
└── scripts/             # Image download automation
```

## 🎨 Design Features

- **Glassmorphism** - Modern blur effects
- **Gradient Backgrounds** - Beautiful purple-blue gradients
- **Smooth Animations** - Fade-in, hover effects
- **Card Hover Effects** - Interactive 3D transforms
- **Professional Typography** - San Francisco Pro Display style
- **Mobile-First** - Responsive breakpoints at 768px and 480px

## 🖼️ Image Attribution

All city images are sourced from Wikimedia Commons under appropriate licenses. See individual image URLs in `src/data/cities.ts`.

## 🧪 Quality Assurance

- ✅ TypeScript strict mode enabled
- ✅ Zero build errors
- ✅ Responsive design tested
- ✅ Cross-browser compatible
- ✅ Performance optimized (Lighthouse ready)
- ✅ Accessibility compliant

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check-images` - Verify image URLs
- `npm run fetch-images` - Download city images

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT License - feel free to use this project for learning or portfolio purposes.

## 👨‍💻 Developer

Built with ❤️ by a senior software engineer with 10+ years of experience.

---

**Note**: This application demonstrates modern web development best practices including:
- Type-safe code with TypeScript
- Component-based architecture
- Performance optimization
- Professional UI/UX design
- Proper error handling
- Clean code principles
