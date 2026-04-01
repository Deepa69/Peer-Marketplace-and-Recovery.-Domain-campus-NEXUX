# 🏫 Campus Nexus: Peer Marketplace & Recovery + 💬 Real-time Chat

## 🚀 New Features
- **💬 Real-time Chat**: Click "Chat" on any listing → instant messaging room per item (localStorage sync)
- Auto-polling (3s updates) – multi-tab/device "live" chat
- Own messages right-aligned blue, others left gray
- **Enhanced**: Lost/Found statuses, better forms/map, FREE items styling

## Features (Complete)
- **Marketplace**: Buy/sell textbooks, drafters, electronics
- **Lost & Found**: Auto-tab for lost/found items  
- **Campus Map**: Clickable pins filter by location
- **Search/Filter**: Title, category, status, location
- **EmailJS Contact**: SMS via carrier (demo + real setup)
- **localStorage**: Offline, multi-session persistence
- **Responsive**: Mobile-first design

## Quick Start ✨
1. **Open** `index.html` (double-click / Live Server)
2. **Login** (local): Name + email  
3. **Add Item**: Test listings (Lost/Found → Recovery tab)
4. **Chat**: Click "💬 Chat" → Send messages (2nd tab sees live!)
5. **Map**: Pins show items (green=sell, red=lost)
6. **Contact**: EmailJS (dummy logs console, real SMS)

## EmailJS Real SMS (2min FREE) 📱
```
Demo: Dummy keys → "Sent!" console log
Real: 
1. emailjs.com → Sign up Gmail/Outlook
2. Services → New → Service ID  
3. Email Templates → New → Template ID
4. Account → Public Key
5. Paste → Init → Contact sends SMS!
```
**Carriers**: Edit `contactSeller()` carriers map (script.js)

## Customization 🔧
```js
// script.js
campusZones.push('Your Building'); // Map
// Add mock items[]
```

## Deploy Free 🚀
- **GitHub Pages**: Settings → Pages → Deploy from main
- **Netlify**: Drag folder / `npx netlify dev`

## Tech Stack 🛠️
✅ Vanilla HTML/CSS/JS  
✅ localStorage (no server!)  
✅ EmailJS CDN  
✅ Responsive Grid/Flexbox  
✅ Auto-sync polling  

## Test Flow ✅
```
1️⃣ Login "Alice alice@test.com"
2️⃣ Add "Lost Pen" → Recovery tab  
3️⃣ Open 2nd browser tab → Login "Bob"
4️⃣ Chat on "Lost Pen" → Live messages!
5️⃣ Map pin → Filter "Lib A"  
6️⃣ Contact → EmailJS
```

**Live Demo Ready!** 🎉
