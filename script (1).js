// Campus Nexus - Main Logic
// Data models
let items = JSON.parse(localStorage.getItem('campusItems')) || [
  // Mock data
  {id: 1, title: 'Calculus Textbook', desc: '2nd ed, good condition', category: 'textbook', price: 20, location: 'Lib A', status: 'sell', user: 'Alice', timestamp: Date.now()},
  {id: 2, title: 'Drafter Set', desc: 'Complete kit', category: 'drafter', price: 15, location: 'Eng Bldg', status: 'sell', user: 'Bob', timestamp: Date.now()},
  {id: 3, title: 'Lost Charger', desc: 'White USB-C', category: 'electronics', price: 0, location: 'Cafeteria', status: 'lost', user: 'Charlie', timestamp: Date.now()},
  {id: 4, title: 'Found Notes', desc: 'Bio class', category: 'textbook', price: 0, location: 'Dorm C', status: 'found', user: 'Dana', timestamp: Date.now()}
];
let users = JSON.parse(localStorage.getItem('campusUsers')) || [];
let currentUser = localStorage.getItem('currentUser') || null;

const campusZones = ['Lib A', 'Eng Bldg', 'Cafeteria', 'Dorm C', 'Lecture Hall']; // Mock campus locations

// Save to localStorage
function saveData() {
  localStorage.setItem('campusItems', JSON.stringify(items));
  localStorage.setItem('campusUsers', JSON.stringify(users));
  localStorage.setItem('currentUser', currentUser);
}

// Current user
function setCurrentUser() {
  const name = document.getElementById('userName').value;
  const email = document.getElementById('userEmail').value;
  if (name && email) {
    currentUser = {name, email};
    document.getElementById('currentUser').textContent = `Logged as: ${name}`;
    saveData();
    loadAllItems();
  }
}

// Items CRUD
let nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
function addItem() {
  if (!currentUser) return alert('Login first!');
  const item = {
    id: nextId++,
    title: document.getElementById('itemTitle').value,
    desc: document.getElementById('itemDesc').value,
    category: document.getElementById('itemCategory').value,
    price: parseFloat(document.getElementById('itemPrice').value) || 0,
    location: document.getElementById('itemLocation').value,
    status: document.getElementById('itemStatus').value,
    user: currentUser.name,
    timestamp: Date.now()
  };
  items.unshift(item); // Newest first
  saveData();
  loadAllItems();
  clearForm();
}

function clearForm() {
  document.getElementById('itemTitle').value = '';
  // ... clear others
}

// Render listings
function renderListings(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = list.map(item => `
    <div class="listing-card">
      <div class="listing-title">${item.title}</div>
      <div class="listing-meta">${item.category} | ${item.status} | ${item.location} | by ${item.user}</div>
      <p>${item.desc}</p>
      ${item.price > 0 ? `<div class="listing-price">$${item.price}</div>` : ''}
      <button class="contact-btn" onclick="contactSeller(${item.id})">Contact</button>
    </div>
  `).join('');
}

// Load all
function loadAllItems() {
  renderListings(items, 'marketplaceList');
  // Filter recovery (lost/found)
  const recoveryItems = items.filter(i => i.status === 'lost' || i.status === 'found');
  renderListings(recoveryItems, 'recoveryList');
}

// Filter
function filterItems() {
  const query = document.getElementById('searchQuery').value.toLowerCase();
  const status = document.getElementById('filterStatus').value;
  const category = document.getElementById('filterCategory').value;
  
  let filtered = items.filter(item => {
    return (!query || item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query) ||
            item.category.includes(query) || item.location.toLowerCase().includes(query)) &&
           (!status || item.status === status) &&
           (!category || item.category === category);
  });
  renderListings(filtered, 'marketplaceList');
}

// Contact (EmailJS)
let emailjsReady = false;
function initEmailJS() {
  const publicKey = document.getElementById('publicKey').value;
  const serviceId = document.getElementById('serviceId').value;
  const templateId = document.getElementById('templateId').value;
  if (publicKey && serviceId && templateId) {
    emailjs.init(publicKey);
    emailjsReady = true;
    alert('EmailJS ready!');
  }
}

function contactSeller(itemId) {
  if (!emailjsReady) return alert('Init EmailJS first!');
  const item = items.find(i => i.id === itemId);
  if (!item || !currentUser) return;
  
  const templateParams = {
    to_email: 'mock@carrier.net', // Edit carriers below
    seller: item.user,
    buyer: currentUser.name,
    item_title: item.title,
    message: prompt('Your message:')
  };
  
  // Carrier map (add more)
  const carriers = {
    att: '@txt.att.net',
    tmobile: '@tmomail.net',
    verizon: '@vtext.com'
  };
  // Assume seller email known or mock

  emailjs.send(document.getElementById('serviceId').value, document.getElementById('templateId').value, templateParams)
    .then(() => alert('Contact sent!'), () => alert('Error'));
}

// Map (simple SVG grid)
function renderMap() {
  const map = document.getElementById('campusMap');
  let pins = '';
  items.forEach(item => {
    const zoneIndex = campusZones.indexOf(item.location);
    if (zoneIndex > -1) {
      pins += `<circle cx="${100 + zoneIndex * 150}" cy="200" r="20" fill="${item.status === 'lost' ? 'red' : 'green'}" onclick="filterByLocation('${item.location}')"/>`;
    }
  });
  map.innerHTML = `
    <svg viewBox="0 0 800 400">
      <rect width="800" height="400" fill="#e0f7fa"/>
      ${campusZones.map((z, i) => `<text x="${50 + i*150}" y="50" font-size="20">${z}</text>`).join('')}
      ${pins}
    </svg>
  `;
}

function filterByLocation(location) {
  document.getElementById('searchQuery').value = location;
  filterItems();
}

// Tabs
function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  event.target.classList.add('active');
  if (tabId === 'map') renderMap();
}

// Init
window.onload = () => {
  if (currentUser) {
    document.getElementById('currentUser').textContent = `Logged as: ${currentUser.name}`;
  }
  loadAllItems();
  renderMap();
};

