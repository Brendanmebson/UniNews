# 🎓 UniNews - Campus Digital Noticeboard Platform
A modern, real-time digital noticeboard platform for campus communication with AI-powered features, multi-campus support, and community engagement.

## Url
https://uninews-demo.vercel.app

## ✨ Features

- 📢 Real-time Announcements - Live updates with auto-refresh
- 🤖 AI Chatbot - Intelligent assistant for queries
- 🔊 Text-to-Speech - Voice announcements for accessibility
- 🏫 Multi-Campus Support - Manage multiple locations
- 💬 Community Forums - Discussion boards
- 🎯 Smart Categorization - Academic, Events, Emergency, General
- 🔍 Advanced Search - Find content quickly
- 📱 Responsive Design - Works on all devices
- 🌓 Dark/Light Mode - Customizable themes
- 👤 User Profiles - Personalized experience

<img width="1261" height="739" alt="Screenshot 2025-12-05 at 2 17 05 AM" src="https://github.com/user-attachments/assets/d4dc2905-60b0-440e-9866-1033feaffb15" />
<img width="1248" height="738" alt="Screenshot 2025-12-05 at 2 18 38 AM" src="https://github.com/user-attachments/assets/1ab7863c-0f52-4b23-8b0d-7a02131ca3af" />
<img width="1249" height="739" alt="Screenshot 2025-12-05 at 2 18 03 AM" src="https://github.com/user-attachments/assets/9b4469dc-0c65-494d-9e67-f88689437b39" />
<img width="1250" height="741" alt="Screenshot 2025-12-05 at 2 17 38 AM" src="https://github.com/user-attachments/assets/628ba365-6504-4840-b6f3-6fd3b9b36127" />

## 🚀 Quick Start
### Installation
Clone repository
```
git clone https://github.com/yourusername/uninews.git
cd uninews
```

## Install dependencies
```
npm install
```
## Start dev servers (Vite + JSON Server)
```
npm run dev
```

Open `http://localhost:5173` in your browser.

## Demo Credentials

**Admin:** admin@uninews.edu / admin123  
**Student:** student@uninews.edu / student123


## 📁 Project Structure
```
uninews/
├── src/
│   ├── components/     # UI components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── store/          # State management
│   ├── types/          # TypeScript types
│   ├── utils/          # Utilities
│   └── styles/         # Themes
├── db.json            # Mock database
└── package.json
```
# 🛠️ Tech Stack

- React 18 + TypeScript
- Vite - Build tool
- Material-UI - Components
- React Router - Navigation
- React Query - Data fetching
- Zustand - State management
- JSON Server - Mock API

# 🎯 Usage
## Students

- Browse and search announcements
- Filter by category and campus
- Use text-to-speech for accessibility
- Participate in forums
- Chat with AI assistant
- Bookmark favorites

## Admins

- Create/edit/delete announcements
- Rich text editor with formatting
- Set priorities and pin important posts
- View analytics dashboard
- Manage categories and tags

# 🔧 Configuration
Create .env file:
```
envVITE_API_URL=http://localhost:3001
VITE_APP_NAME=UniNews
```
## 🚀 Deployment
Build for production
```
npm run build
```
## Preview build
```
npm run preview
```
- Deploy to Netlify

- Push to GitHub
- Connect repository to Netlify
- Build command: npm run build
- Publish directory: dist

## 🎨 Customization
Add New Category
### typescript// src/utils/constants.ts
```
export const CATEGORIES = [
  { value: 'NewCategory', label: 'New Category', color: '#color' }
];
Change Theme
typescript// src/styles/theme.ts
primary: {
  main: '#your-color'
}
```

## 📚 API Endpoints
```
GET    /announcements          # Get all
POST   /announcements          # Create (Admin)
PATCH  /announcements/:id      # Update (Admin)
DELETE /announcements/:id      # Delete (Admin)

GET    /forums                 # Get discussions
POST   /forums                 # Create discussion
GET    /forumReplies           # Get replies
POST   /forumReplies           # Create reply
```

## 🐛 Troubleshooting
 Port already in use
```
npx kill-port 5173
```

## Clear cache
```
rm -rf node_modules dist
npm install
```
## 🤝 Contributing

- Fork the repository
- Create feature branch (git checkout -b feature/Feature)
- Commit changes (git commit -m 'Add Feature')
- Push to branch (git push origin feature/Feature)
- Open Pull Request

## 📄 License
MIT License - see LICENSE file for details
## 👨‍💻 Author
Brendan - Fullstack Developer
- GitHub: @Brendanmebson
## 🙏 Acknowledgments

- Material-UI for components
- React team for the framework
- Open source community


Made with ❤️ for campus communities worldwide React + TypeScript + Vite
