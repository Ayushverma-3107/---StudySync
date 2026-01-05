# 📚 StudySync - Smart Student Planner

A comprehensive Progressive Web App (PWA) designed to help students manage their academic life, track fitness goals, and stay organized. StudySync combines subject management, timetable scheduling, task tracking, workout logging, and academic goal setting in one beautiful, modern interface.

![StudySync](https://img.shields.io/badge/Version-2.0-blue) ![PWA](https://img.shields.io/badge/PWA-Enabled-success) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: View total subjects, classes today, completed tasks, and workout streak at a glance
- **Quick Actions**: Fast access to add subjects, schedule classes, create tasks, and log workouts
- **Today's Schedule**: See all your classes scheduled for the current day

### 📚 Subject Management
- Add and organize subjects with custom color coding
- Visual subject cards with color indicators
- Easy subject removal and management

### 🗓️ Smart Timetable
- Weekly schedule view with all 7 days
- Add classes with time slots, subjects, and room locations
- Visual week grid layout
- Automatic sorting by time

### ✅ Smart Checklist
- **Priority System**: High, Medium, and Low priority tasks
- **Due Dates**: Set deadlines for tasks
- **Task Filters**: Filter by All, Pending, Completed, or High Priority
- **Progress Tracking**: Visual progress bar showing completion percentage
- **Task Management**: Mark tasks as complete, delete tasks

### 🏋️ Fitness Tracker
- Log workouts with activity type, duration, and category
- **Workout Categories**: Cardio, Strength, Flexibility, Sports
- **Statistics**: Track total workouts, minutes exercised, and current streak
- **Streak Calculation**: Automatic consecutive day streak tracking

### 📖 Academic Goals
- Set academic goals with categories (Study, Exam Prep, Project, Skill Development)
- **Deadline Tracking**: Set target dates with visual indicators
- **Status Indicators**: See overdue, urgent (≤7 days), and completed goals
- **Goal Statistics**: Track active and completed goals

### 🎨 Additional Features
- **Dark Mode**: Toggle between light and dark themes
- **Notifications**: Browser notifications for important events
- **Data Export/Import**: Backup and restore your data as JSON
- **Offline Support**: Works offline with service worker caching
- **Print Support**: Print-friendly layouts
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **PWA Ready**: Install as a native app on your device

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build process required - runs entirely in the browser

### Installation

1. **Clone or Download** the repository:
   ```bash
   git clone <repository-url>
   cd StudySync
   ```

2. **Open the Application**:
   - Simply open `index.html` in your web browser
   - Or use a local web server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Install as PWA** (Optional):
   - Open the app in a supported browser
   - Look for the "Install" prompt in your browser's address bar
   - Click to install and use StudySync as a standalone app

## 📁 Project Structure

```
StudySync/
│
├── index.html          # Main HTML file with app structure
├── script.js           # Application logic and functionality
├── style.css           # Styling and responsive design
├── manifest.json       # PWA manifest configuration
├── service-worker.js   # Service worker for offline support
└── README.md          # This file
```

## 🎯 Usage Guide

### Adding Subjects
1. Navigate to the **Subjects** tab
2. Enter a subject name (e.g., "Mathematics")
3. Choose a color for the subject
4. Click "Add Subject"

### Scheduling Classes
1. Go to the **Timetable** tab
2. Select a day of the week
3. Choose a subject from the dropdown
4. Set start and end times
5. Optionally add a room/location
6. Click "Add to Timetable"

### Creating Tasks
1. Open the **Checklist** tab
2. Enter task description
3. Select priority level (Low, Medium, High)
4. Set a due date (optional)
5. Click "Add Task"
6. Use filters to view specific task categories

### Logging Workouts
1. Visit the **Workout** tab
2. Enter workout activity description
3. Enter duration in minutes
4. Select workout type (Cardio, Strength, Flexibility, Sports)
5. Click "Log Workout"

### Setting Academic Goals
1. Go to the **Academics** tab
2. Enter your goal description
3. Select a category
4. Set a target deadline
5. Click "Add Goal"

### Data Management
- **Export Data**: Click "Export Data" to download a JSON backup
- **Import Data**: Click "Import Data" to restore from a backup file
- **Clear All**: Remove all data (use with caution!)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Vanilla JavaScript with classes and modern features
- **Service Worker API**: Offline functionality and caching
- **Web App Manifest**: PWA installation support
- **LocalStorage API**: Client-side data persistence
- **Notification API**: Browser notifications

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 PWA Features

StudySync is a Progressive Web App, which means:
- **Installable**: Add to home screen on mobile and desktop
- **Offline Support**: Works without internet connection
- **Fast Loading**: Cached resources for quick access
- **App-like Experience**: Standalone window when installed

## 🎨 Customization

### Theme Colors
Edit CSS variables in `style.css`:
```css
:root {
  --primary: #4f46e5;
  --secondary: #06b6d4;
  --accent: #f59e0b;
  /* ... more variables */
}
```

### Adding Features
The app uses a modular class-based structure. Extend `StudySyncApp` class in `script.js` to add new features.

## 🔒 Data Privacy

- All data is stored locally in your browser's LocalStorage
- No data is sent to external servers
- Export/Import functionality allows you to backup your data
- Your privacy is completely protected

## 🐛 Troubleshooting

### Notifications Not Working
- Ensure you've granted notification permissions in your browser settings
- Check that notifications are enabled in the app (toggle button in nav)

### Data Not Persisting
- Check that LocalStorage is enabled in your browser
- Ensure you're not using private/incognito mode (data clears on close)

### PWA Not Installing
- Use a supported browser (Chrome, Edge, Safari)
- Ensure you're accessing via HTTPS or localhost
- Check that `manifest.json` is properly configured

## 📝 Development Notes

- The app uses vanilla JavaScript (no frameworks)
- Data is stored in browser LocalStorage
- Service worker caches static assets for offline use
- Responsive design uses CSS Grid and Flexbox
- Dark mode is toggled via CSS class on body element

## 🤝 Contributing

Contributions are welcome! This project was created by **4 BUGS**.

To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available for educational and personal use.

## 👥 Credits

**Made with ❤️ by 4 BUGS | © 2025 StudySync**

---

## 🚀 Quick Start Commands

```bash
# Serve locally with Python
python -m http.server 8000

# Serve locally with Node.js
npx http-server

# Open in browser
# Navigate to http://localhost:8000
```

## 📊 Features Overview

| Feature | Status | Description |
|---------|--------|-------------|
| Dashboard | ✅ | Real-time statistics and quick actions |
| Subjects | ✅ | Color-coded subject management |
| Timetable | ✅ | Weekly class scheduling |
| Checklist | ✅ | Priority-based task management |
| Workout Tracker | ✅ | Fitness logging with streaks |
| Academic Goals | ✅ | Goal setting with deadlines |
| Dark Mode | ✅ | Light/Dark theme toggle |
| Notifications | ✅ | Browser notification support |
| Export/Import | ✅ | Data backup and restore |
| Offline Support | ✅ | PWA with service worker |
| Responsive | ✅ | Mobile, tablet, desktop |

---

**Happy Studying! 📚✨**

