// Campus Nexus - Complete Logic (core + Chat System)

// ===== CORE (from script (1).js) =====
let items = JSON.parse(localStorage.getItem('campusItems')) || [
  {id: 1, title: 'Calculus Textbook', desc: '2nd ed, good condition', category: 'textbook', price: 20, location: 'Lib A', status: 'sell', user: 'Alice', timestamp: Date.now()},
  {id: 2, title: 'Drafter Set', desc: 'Complete kit', category: 'drafter', price: 15, location: 'Eng Bldg', status: 'sell', user: 'Bob', timestamp: Date.now()},
  {id: 3, title: 'Lost Charger', desc: 'White USB-C', category: 'electronics', price: 0, location: 'Cafeteria', status: 'lost', user: 'Charlie', timestamp: Date.now()},
  {id: 4, title: 'Found Notes', desc: 'Bio class', category: 'textbook', price: 0, location: 'Dorm C', status: 'found', user: 'Dana', timestamp: Date.now()}
];

let chats = JSON.parse(localStorage.getItem('campusChats')) || {}; // {itemId: [{user, message, timestamp}]}
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let emailjsReady = false;

const campusZones = ['Lib A', 'Eng Bldg', 'Cafeteria', 'Dorm C', 'Lecture Hall'];

// Save data
function saveData() {
  localStorage.setItem('campusItems', JSON.stringify(items));
  localStorage.setItem('campusChats', JSON.stringify(chats));
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// User login
function setCurrentUser() {
  const name = document.getElementById('userName').value;
  const email = document.getElementById('userEmail').value;
  if (name && email) {
    currentUser = {name, email};
    document.getElementById('currentUser').textContent = `Logged as: ${name}`;
    saveData();
    loadAllItems();
    loadChats();
  }
}

// Items
let nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
function addItem() {
  if (!currentUser) return alert('Login first!');
  const status = document.getElementById('itemStatus').value;
  const item = {
    id: nextId++,
    title: document.getElementById('itemTitle').value,
    desc: document.getElementById('itemDesc').value,
    category: document.getElementById('itemCategory').value,
    price: parseFloat(document.getElementById('itemPrice').value) || 0,
    location: document.getElementById('itemLocation').value || campusZones[0],
    status: ['lost', 'found'].includes(status) ? status : status, // Support recovery statuses
    user: currentUser.name,
    timestamp: Date.now()
  };
  items.unshift(item);
  saveData();
  loadAllItems();
  document.getElementById('itemTitle').value = '';
}

// Render listings with chat button
function renderListings(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = list.map(item => `
    <div class="listing-card">
      <div class="listing-title">${item.title}</div>
      <div class="listing-meta">${item.category} | ${item.status} | ${item.location} | by ${item.user}</div>
      <p>${item.desc}</p>
      ${item.price > 0 ? `<div class="listing-price">$${item.price}</div>` : '<div class="free">FREE</div>'}
      <button class="contact-btn" onclick="contactSeller(${item.id}, '${item.user}')">Contact</button>
      <button class="chat-btn" onclick="openChat(${item.id})">💬 Chat</button>
    </div>
  `).join('');
}

// Load tabs
function loadAllItems() {
  renderListings(items.filter(i => !['lost','found'].includes(i.status)), 'marketplaceList');
  renderListings(items.filter(i => ['lost','found'].includes(i.status)), 'recoveryList');
}

// Filter
function filterItems() {
  const query = document.getElementById('searchQuery').value.toLowerCase();
  const status = document.getElementById('filterStatus').value;
  const category = document.getElementById('filterCategory').value;
  const filtered = items.filter(item => 
    (!query || [item.title, item.desc, item.category, item.location, item.user].some(f => f.toLowerCase().includes(query))) &&
    (!status || item.status === status) &&
    (!category || item.category === category)
  );
  renderListings(filtered, 'marketplaceList');
}

// EmailJS
function initEmailJS() {
  const publicKey = document.getElementById('publicKey').value;
  emailjs.init(publicKey);
  emailjsReady = true;
  console.log('EmailJS ready!');
}

function contactSeller(id, seller) {
  if (!currentUser) return alert('Login!');
  const item = items.find(i => i.id === id);
  const msg = prompt('Message:') || 'Interested!';
  const params = {
    to_name: seller,
    from_name: currentUser.name,
    item_title: item.title,
    message: msg
  };
  if (emailjsReady) {
    emailjs.send('service_abc123', 'template_xyz789', params).then(() => alert('Sent!'));
  } else {
    console.log('Demo send:', params);
    alert('Demo mode: Check console');
  }
}

// ===== NEW: CHAT SYSTEM =====
function openChat(itemId) {
  if (!currentUser) return alert('Login first!');
  const item = items.find(i => i.id === itemId);
  if (!item) return;
  
  document.getElementById('chatTitle').textContent = `${item.title} - Chat`;
  document.getElementById('chatItemId').value = itemId;
  loadChat(itemId);
  document.getElementById('chatSection').classList.add('active');
  showTab('chat');
}

function loadChats() {
  renderListings(Object.keys(chats).map(id => items.find(i => i.id == id) || {id, title: 'Chat ' + id}).filter(i => i.title), 'chatList');
}

function loadChat(itemId) {
  const messages = chats[itemId] || [];
  const container = document.getElementById('chatMessages');
  container.innerHTML = messages.map(msg => `
    <div class="message-bubble ${msg.user === currentUser.name ? 'own' : 'other'}">
      <strong>${msg.user}:</strong> ${msg.message}
      <small>${new Date(msg.timestamp).toLocaleTimeString()}</small>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  const itemId = document.getElementById('chatItemId').value;
  const message = document.getElementById('chatInput').value.trim();
  if (!message || !currentUser) return;
  
  if (!chats[itemId]) chats[itemId] = [];
  chats[itemId].push({
    user: currentUser.name,
    message,
    timestamp: Date.now()
  });
  
  saveData();
  loadChat(itemId);
  document.getElementById('chatInput').value = '';
  
  // Poll for updates every 2s
  setTimeout(() => loadChat(itemId), 2000);
}

// Map
function renderMap() {
  const map = document.getElementById('campusMap');
  let pins = campusZones.map((zone, i) => 
    `<circle cx="${100 + i * 150}" cy="200" r="25" fill="#4CAF50" opacity="0.7"/>`
  ).join('') + items.map(item => {
    const zoneIdx = campusZones.indexOf(item.location);
    return zoneIdx > -1 ? `<circle cx="${100 + zoneIdx * 150}" cy="200" r="15" fill="${item.status === 'lost' ? 'red' : 'blue'}" title="${item.title}"/>` : '';
  }).join('');
  
  map.innerHTML = `<svg viewBox="0 0 800 400">${pins}
    ${campusZones.map((z, i) => `<text x="${100 + i*150}" y="350" text-anchor="middle" font-size="16">${z}</text>`).join('')}
  </svg>`;
}

// Tabs + Chat tab support
function showTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(tabName).classList.add('active');
  event.target.classList.add('active');
  
  if (tabName === 'marketplace' || tabName === 'recovery') loadAllItems();
  if (tabName === 'map') renderMap();
  if (tabName === 'chat') loadChats();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  if (currentUser) {
    document.getElementById('currentUser').textContent = `Logged as: ${currentUser.name}`;
  }
  loadAllItems();
  renderMap();
  loadChats();
  
  // Auto-poll all chats every 3s
  setInterval(loadChats, 3000);
});

