# 🏫 Campus Nexus: Peer Marketplace & Recovery

## Features
- **Peer Marketplace**: Buy/sell used academic materials (textbooks, drafters, electronics)
- **Lost & Found Recovery**: Post/report lost items, auto-match nearby
- **Campus-Localized**: Filter by campus zones/buildings
- **Search/Filter**: Category, location, price, status (sell/buy/lost/found)
- **Safe Contact**: Mock SMS/email via EmailJS (free)
- **Persist Data**: localStorage (offline, multi-session)
- **Mock Map**: Visual campus pins
- **Responsive**: Mobile/desktop

## Quick Start
1. Open `campus_nexus/index.html` in browser (double-click or Live Server).
2. Add test listings/users.
3. Search/filter, message sellers.
4. Data saves locally.

## EmailJS Setup for Contact (Free, 2min)
**Demo Mode**: Dummy values pre-filled (`service_abc123`, `template_xyz789`, `user_dummykey`) – "Init" button works (logs error console, no send).
**Real SMS**:
1. [emailjs.com](https://www.emailjs.com/) → Free signup Gmail/Outlook (2min).
2. Create Service → **Service ID**.
3. Template: "Campus Nexus: {{item_title}} ${{item.price || 'FREE'}} by {{seller}}. Msg: {{message}}" → **Template ID**.
4. Account → **Public Key**.
5. Paste in app → Init → Contact sends SMS!

**Carriers**: Edit script.js `toEmail` (e.g. `@txt.att.net` AT&T).

## Customization
- Add campus map zones in script.js `campusZones`.
- Mock users/items editable.
- Deploy: GitHub Pages/Netlify.

## Tech
Vanilla HTML/CSS/JS + localStorage + EmailJS. No server needed!

**Test**: Add item → search → contact.

