# ShoreSquad 🌊

Rally your crew, track weather, and hit the next beach cleanup with ShoreSquad - your dope map app for eco-action!

## Project Overview

ShoreSquad is a Progressive Web App (PWA) designed to mobilize young people to clean beaches. It combines interactive mapping, weather forecasting, and social features to make eco-action fun and connected.

### Key Features

- **Interactive Map** 🗺️ - Locate nearby beaches and cleanup events
- **Weather Integration** ⛅ - Real-time tide, wave, and weather data
- **Crew Management** 👥 - Rally your eco-squad and track participation
- **User Profiles** 👤 - Build your impact stats and streak counters
- **Event Creation** + - Organize and coordinate cleanup events
- **Offline Support** - Progressive Web App with service worker caching
- **Mobile-First Design** - Responsive and touch-optimized UI
- **Accessibility** - WCAG 2.1 compliant with ARIA labels

## Brand Identity

### Color Palette
- **Primary Ocean Blue** (#0066CC) - Trust, water, action
- **Vibrant Accent Teal** (#00BCD4) - Energy, youth, optimism
- **Sandy Beach Warm** (#FFB84D) - Friendly, approachable
- **Dark Navy** (#1A1A2E) - Contrast, professionalism
- **Success Green** (#4CAF50) - Eco-action confirmation

### Target Audience
Young people (Gen Z & Millennials) who are passionate about environmental action and social connection.

## Technology Stack

### Frontend
- **HTML5** - Semantic markup with accessibility best practices
- **CSS3** - Custom properties, flexbox, grid, animations
- **JavaScript (ES6+)** - Modern JavaScript with async/await
- **Leaflet.js** - Interactive mapping library
- **PWA APIs** - Service Workers, Web App Manifest, Geolocation

### Performance Features
- Service Worker for offline functionality
- LocalStorage for persistent user data
- Lazy loading for images
- Debounced event handlers
- Optimized CSS with custom properties

### Accessibility
- ARIA labels and roles
- Semantic HTML structure
- Keyboard navigation support
- High contrast color ratios (WCAG AA)
- Focus management in modals
- Screen reader friendly

## Project Structure

```
ShoreSquad/
├── index.html              # HTML5 boilerplate with accessibility
├── css/
│   └── styles.css          # Responsive styles with brand colors
├── js/
│   └── app.js              # Main application logic
├── manifest.json           # PWA manifest for app installation
├── sw.js                   # Service worker for offline support
├── .gitignore              # Git ignore file
├── .vscode/
│   ├── settings.json       # VS Code workspace settings
│   ├── launch.json         # Debug configuration for Live Server
│   └── extensions.json     # Recommended extensions
└── README.md               # This file
```

## Getting Started

### Prerequisites
- VS Code with Live Server extension installed
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for future backend integration)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd ShoreSquad
   ```

2. **Install VS Code Extensions** (Recommended)
   - Live Server (ritwickdey.liveserver)
   - Prettier (esbenp.prettier-vscode)
   - ESLint (dbaeumer.vscode-eslint)
   - GitLens (eamodio.gitlens)

3. **Run with Live Server**
   - Right-click on `index.html` → "Open with Live Server"
   - Or use the command palette: `Ctrl+Shift+P` → "Live Server: Open with Live Server"
   - App will open at `http://localhost:5500`

### Development

```bash
# Git workflow
git add .
git commit -m "Your commit message"
git push origin main

# Code format (if Prettier installed)
npm install prettier --save-dev
npx prettier --write "**/*.{js,css,html}"
```

## User Flows

### 1. **Map Tab**
- View nearby beaches and cleanup events
- Create new cleanup events with location
- See event details and participant count
- Auto-detect user location via geolocation

### 2. **Weather Tab**
- Real-time weather conditions (temp, humidity, wind)
- Marine data (tide, wave height)
- 3-day forecast
- UV index and advisories

### 3. **Crew Tab**
- View crew members
- Invite other users to join
- Track crew participation
- Social gamification badges

### 4. **Profile Tab**
- User avatar and name
- Cleanup statistics
- Environmental impact metrics
- Streak counter
- Login/logout functionality

## API Integration (Future)

The app is structured to integrate with:

- **OpenWeather API** - For real-time weather and marine data
- **Mapbox/Google Maps** - For advanced mapping features
- **Firebase/Supabase** - For user authentication and data storage
- **Geolocation API** - Already integrated via browser native API

## Accessibility Features

- ✅ Semantic HTML5 structure
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Focus indicators (3px outline in accent color)
- ✅ High contrast text (WCAG AA compliant)
- ✅ Mobile-friendly touch targets (48px minimum)
- ✅ Screen reader optimized
- ✅ Alt text for images
- ✅ Focus management in modals

## Performance Optimization

- **Service Worker Caching** - Cache-first strategy for static assets
- **Lazy Loading** - Images load on-demand with Intersection Observer
- **Event Debouncing** - Throttle resize and scroll events
- **LocalStorage** - Minimize API calls with local data persistence
- **CSS Variables** - Reduce duplication and improve maintainability
- **Optimized Bundle** - Minimal external dependencies (Leaflet only)

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Full Support |
| Firefox | Latest | ✅ Full Support |
| Safari | 12+ | ✅ Full Support |
| Edge | Latest | ✅ Full Support |
| Mobile Browsers | Latest | ✅ Full Support (PWA) |

## Installation as PWA

### On Mobile
1. Open app in mobile browser
2. Tap share/menu button
3. Select "Add to Home Screen"
4. App installs with offline access

### On Desktop (Chrome/Edge)
1. Click install icon in address bar
2. Or go to Menu → Install app

## Contributing

1. Create a new branch for features
2. Make changes and test thoroughly
3. Commit with descriptive messages
4. Push to repository
5. Create pull request for review

## Future Enhancements

- [ ] User authentication (Firebase/Auth0)
- [ ] Real-time crew collaboration
- [ ] Push notifications for events
- [ ] Photo gallery for cleanup progress
- [ ] Leaderboards and achievements
- [ ] Integration with environmental agencies
- [ ] Mobile app native wrappers (React Native)
- [ ] Advanced analytics dashboard

## License

MIT License - Feel free to use for educational and personal projects.

## Support & Feedback

For issues, suggestions, or contributions:
- 📧 Email: support@shoresquad.local
- 🐛 Report bugs on GitHub Issues
- 💡 Share feature requests in Discussions

---

**Made with 🌊 for Ocean Lovers**

*ShoreSquad - Rally your crew. Protect the seas. 🌍*
