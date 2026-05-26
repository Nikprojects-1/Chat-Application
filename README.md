# NexusChat — Premium Real-Time Chat Web Application

A production-quality, futuristic real-time chat platform built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. No frameworks or build tools required.

![NexusChat](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Project Information

**Project Name:** NexusChat  
**Type:** Frontend demo / UI showcase  
**Purpose:** Demonstrates modern messaging platform UX with extensive demo data

### Features

- One-to-one private messaging
- Group chat rooms with categories
- Online/offline status & typing indicators
- Message reactions, replies, and read receipts
- Voice & video call UI with controls
- Media gallery & shared files
- Notifications center with filters
- Status/Stories viewer
- Chat analytics dashboard (charts)
- AI assistant chat interface
- Security & privacy settings
- Theme customization & wallpapers
- Global search across messages, users, rooms
- Team workspace & community feed
- Meeting scheduler, archived & starred messages
- Fully responsive mobile/tablet/desktop design

### Technologies Used

| Technology | Usage |
|------------|-------|
| HTML5 | Semantic structure, 27+ pages |
| CSS3 | Variables, Grid, Flexbox, animations, glassmorphism |
| Vanilla JavaScript | Modular architecture, demo data, interactivity |
| LocalStorage | Theme & preference persistence |

---

## How to Run the Project in VS Code

### Step 1: Install Visual Studio Code

1. Download VS Code from [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Run the installer and complete setup
3. Launch Visual Studio Code

### Step 2: Open the Project Folder

1. Open VS Code
2. Go to **File → Open Folder**
3. Select the `Chat Application` folder (this project directory)
4. Click **Select Folder**

### Step 3: Install Live Server Extension

1. Click the **Extensions** icon in the left sidebar (or press `Ctrl+Shift+X`)
2. Search for **Live Server**
3. Install **Live Server** by Ritwick Dey
4. Reload VS Code if prompted

### Step 4: Launch the Application

1. In the Explorer panel, locate `index.html`
2. **Right-click** on `index.html`
3. Click **"Open with Live Server"**
4. Your default browser will open at `http://127.0.0.1:5500` (port may vary)

### Alternative: Open Directly in Browser

Double-click `index.html` to open in your browser. Some features work best with Live Server to avoid CORS issues with local files.

---

## Folder Structure

```
Chat Application/
├── index.html              # Landing page
├── dashboard.html          # Main messaging dashboard
├── chats.html              # Private messaging
├── rooms.html              # Group chat rooms
├── room-details.html       # Room details page
├── contacts.html           # Contacts list
├── profile.html            # User profile
├── notifications.html      # Notifications center
├── calls.html              # Voice/video calls
├── media.html              # Media gallery
├── shared-files.html       # Shared files
├── search.html             # Search messages
├── analytics.html          # Chat analytics
├── settings.html           # App settings
├── themes.html             # Theme customization
├── workspace.html          # Team workspace
├── community.html          # Community feed
├── archived.html           # Archived chats
├── starred.html            # Starred messages
├── ai-assistant.html       # AI assistant UI
├── security.html           # Security & privacy
├── status.html             # Status/stories
├── meeting.html            # Meeting scheduler
├── about.html              # About page
├── contact.html            # Contact page
├── css/
│   ├── style.css           # Core design system
│   ├── dashboard.css       # Dashboard components
│   ├── chat.css            # Chat & call UI
│   ├── themes.css          # Themes, analytics, media
│   └── responsive.css      # Responsive breakpoints
├── js/
│   ├── app.js              # Core application logic
│   ├── chats.js            # Messaging module
│   ├── rooms.js            # Rooms module
│   ├── calls.js            # Calls module
│   ├── analytics.js        # Analytics charts
│   ├── notifications.js    # Notifications
│   ├── search.js           # Search & filters
│   ├── themes.js           # Theme management
│   └── data/
│       └── demo-data.js    # Large demo datasets
├── assets/
│   ├── images/
│   ├── audio/
│   └── videos/
└── README.md
```

---

## Messaging System

The private messaging system (`chats.html` + `chats.js`) includes:

- Dynamic chat list with search
- Message bubbles (sent/received) with animations
- Typing indicators (simulated)
- Read/delivered status
- Emoji reactions, replies, pinning UI
- Text, image, file, and voice message types
- Real-time message sending (frontend demo)

---

## Group Chat System

Group rooms (`rooms.html`, `room-details.html`) feature:

- Room categories: Study, Gaming, Workspace, Community, Social
- Member lists and activity streams
- Create/join room UI
- 30+ demo rooms with realistic metadata

---

## Notifications

The notifications module provides:

- 120+ demo notifications
- Filter by type (messages, mentions, calls, etc.)
- Toast popups (live demo every 15 seconds on dashboard)
- Mark all as read functionality

---

## Demo Datasets

`js/data/demo-data.js` generates:

| Dataset | Count |
|---------|-------|
| Users | 80 |
| Chats | 45 (20–150 messages each) |
| Total Messages | 5,000+ |
| Rooms | 30 |
| Notifications | 120 |
| Media Files | 80 |
| Stories | 24 |
| Call Logs | 35 |
| Activity Logs | 50 |

All data uses fictional names — no personal information or real branding.

---

## Theme Customization

- 6 color themes (Default, Ocean, Sunset, Forest, Rose, Midnight)
- 6 chat wallpapers
- Theme marketplace UI
- Preferences saved to `localStorage`

**Keyboard Shortcuts:**
- `Ctrl+K` — Global search
- `Ctrl+,` — Settings

---

## Browser Compatibility

| Browser | Supported |
|---------|-----------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |

---

## Usage Guide

1. Start at **index.html** for the landing page
2. Click **Launch Dashboard** to enter the app
3. Use the **sidebar** to navigate all 27 pages
4. Open **Messages** to chat — select a conversation and type to send
5. Visit **Analytics** for charts and engagement data
6. Try **Themes** to switch color schemes instantly

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Page looks unstyled | Ensure CSS paths are correct; use Live Server |
| JavaScript not working | Check browser console; use Live Server instead of `file://` |
| Live Server not appearing | Restart VS Code after installing extension |
| Sidebar not visible on mobile | Tap the ☰ menu button |
| Theme not saving | Enable cookies/localStorage in browser |

---

## Performance Optimization

- Efficient DOM updates (targeted `innerHTML` renders)
- CSS animations (GPU-accelerated transforms)
- Intersection Observer for scroll reveals
- Debounced search (300ms)
- Lazy particle generation (20 particles max)
- Modular JS loaded per page

---

## License

Demo project for educational and portfolio purposes.

---

**Built with ❤️ using HTML5, CSS3, and Vanilla JavaScript**
