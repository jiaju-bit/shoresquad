/**
 * ShoreSquad - Main Application JavaScript
 * Handles navigation, map rendering, weather data, crew management, and user interactions
 */

// ===================================
// APPLICATION STATE
// ===================================

const appState = {
    user: {
        id: null,
        name: 'Beach Lover',
        avatar: '👤',
        cleanupCount: 0,
        impactValue: 0,
        streak: 0,
        isLoggedIn: false
    },
    currentLocation: {
        lat: 1.3521,
        lng: 103.8198
    },
    events: [],
    crew: [],
    map: null,
    weatherData: null
};

// ===================================
// DOM ELEMENTS
// ===================================

const elements = {
    navBtns: document.querySelectorAll('.nav-btn'),
    tabSections: document.querySelectorAll('.tab-section'),
    mapContainer: document.getElementById('map'),
    weatherContent: document.getElementById('weatherContent'),
    crewList: document.getElementById('crewList'),
    userName: document.getElementById('userName'),
    userAvatar: document.getElementById('userAvatar'),
    cleanupCount: document.getElementById('cleanupCount'),
    impactValue: document.getElementById('impactValue'),
    streakCount: document.getElementById('streakCount'),
    createEventBtn: document.getElementById('createEventBtn'),
    eventModal: document.getElementById('eventModal'),
    eventForm: document.getElementById('eventForm'),
    modalClose: document.querySelector('.modal-close'),
    notificationBtn: document.getElementById('notificationBtn'),
    notificationBadge: document.getElementById('notificationBadge'),
    loginBtn: document.getElementById('loginBtn'),
    inviteBtn: document.getElementById('inviteBtn')
};

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('ShoreSquad App Initializing...');
    
    initializeNavigation();
    initializeMap();
    fetchWeatherData();
    loadLocalStorage();
    updateUIState();
    setupEventListeners();
    registerServiceWorker();
    
    // Check for user location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                appState.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                updateMapCenter();
            },
            error => console.log('Geolocation access denied:', error)
        );
    }
});

// ===================================
// NAVIGATION & TAB SWITCHING
// ===================================

function initializeNavigation() {
    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
}

function switchTab(tabName) {
    // Update active tab section
    elements.tabSections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Update active nav button
    elements.navBtns.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
        }
    });
    
    // Trigger specific actions based on tab
    if (tabName === 'map' && appState.map) {
        setTimeout(() => appState.map.invalidateSize(), 100);
    } else if (tabName === 'weather') {
        renderWeather();
    }
    
    // Save preference
    localStorage.setItem('lastTab', tabName);
}

// ===================================
// MAP FUNCTIONALITY (Leaflet.js)
// ===================================

function initializeMap() {
    // Initialize Leaflet map
    appState.map = L.map('map').setView(
        [appState.currentLocation.lat, appState.currentLocation.lng],
        12
    );
    
    // Add tile layer from OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        tileSize: 512,
        zoomOffset: -1
    }).addTo(appState.map);
    
    // Add user location marker
    L.circleMarker(
        [appState.currentLocation.lat, appState.currentLocation.lng],
        {
            radius: 8,
            fillColor: '#00BCD4',
            color: '#0066CC',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.8
        }
    ).addTo(appState.map).bindPopup('📍 Your Location');
    
    // Add sample beach cleanup events
    addSampleEvents();
}

function addSampleEvents() {
    const sampleEvents = [
        {
            id: 1,
            name: 'East Coast Beach Cleanup',
            lat: 1.3021,
            lng: 103.8626,
            date: '2025-12-08',
            participants: 12,
            impact: 50
        },
        {
            id: 2,
            name: 'Pulau Ubin Coastal Clean',
            lat: 1.4043,
            lng: 103.9417,
            date: '2025-12-15',
            participants: 8,
            impact: 35
        },
        {
            id: 3,
            name: 'Sentosa Marine Restoration',
            lat: 1.2497,
            lng: 103.8269,
            date: '2025-12-22',
            participants: 20,
            impact: 80
        }
    ];
    
    sampleEvents.forEach(event => {
        appState.events.push(event);
        
        const marker = L.marker([event.lat, event.lng], {
            icon: L.icon({
                iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHRleHQgeT0iMTgiIGZvbnQtc2l6ZT0iMjAiPkMg</base64Encode9udCkjJ+KIkeKIkS+KIkU=</base64Encode9udCkjJ+KIkeKIkS+KIkU=',
                iconSize: [32, 32],
                iconAnchor: [16, 32]
            })
        }).addTo(appState.map);
        
        const popup = `
            <div class="event-popup">
                <strong>${event.name}</strong><br>
                📅 ${event.date}<br>
                👥 ${event.participants} participants<br>
                🌍 Impact: ${event.impact}kg
            </div>
        `;
        
        marker.bindPopup(popup);
    });
}

function updateMapCenter() {
    if (appState.map) {
        appState.map.setView(
            [appState.currentLocation.lat, appState.currentLocation.lng],
            12
        );
    }
}

// ===================================
// WEATHER FUNCTIONALITY
// ===================================

async function fetchWeatherData() {
    try {
        // Simulate weather API call (replace with real API)
        appState.weatherData = {
            temp: 28,
            condition: 'Partly Cloudy',
            humidity: 75,
            windSpeed: 12,
            waves: 0.8,
            tide: 'Rising',
            uv: 7,
            forecast: [
                { day: 'Mon', high: 29, low: 24, condition: '⛅' },
                { day: 'Tue', high: 27, low: 23, condition: '🌧️' },
                { day: 'Wed', high: 30, low: 25, condition: '☀️' }
            ]
        };
        renderWeather();
    } catch (error) {
        console.error('Weather API Error:', error);
        elements.weatherContent.innerHTML = '<p>Unable to load weather data</p>';
    }
}

function renderWeather() {
    if (!appState.weatherData) return;
    
    const weather = appState.weatherData;
    elements.weatherContent.innerHTML = `
        <div class="weather-main">
            <div class="weather-header">
                <h2>Current Conditions</h2>
                <span class="weather-icon">⛅</span>
            </div>
            <div class="weather-stats">
                <div class="weather-stat">
                    <span class="stat-label">Temperature</span>
                    <span class="stat-value">${weather.temp}°C</span>
                </div>
                <div class="weather-stat">
                    <span class="stat-label">Condition</span>
                    <span class="stat-value">${weather.condition}</span>
                </div>
                <div class="weather-stat">
                    <span class="stat-label">Humidity</span>
                    <span class="stat-value">${weather.humidity}%</span>
                </div>
                <div class="weather-stat">
                    <span class="stat-label">Wind Speed</span>
                    <span class="stat-value">${weather.windSpeed} km/h</span>
                </div>
                <div class="weather-stat">
                    <span class="stat-label">Waves</span>
                    <span class="stat-value">${weather.waves}m</span>
                </div>
                <div class="weather-stat">
                    <span class="stat-label">Tide</span>
                    <span class="stat-value">${weather.tide}</span>
                </div>
            </div>
            <div class="weather-forecast">
                <h3>3-Day Forecast</h3>
                <div class="forecast-cards">
                    ${weather.forecast.map(day => `
                        <div class="forecast-card">
                            <span class="forecast-day">${day.day}</span>
                            <span class="forecast-icon">${day.condition}</span>
                            <span class="forecast-temp">${day.high}° / ${day.low}°</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// ===================================
// EVENT CREATION & MANAGEMENT
// ===================================

function setupEventListeners() {
    // Event creation
    if (elements.createEventBtn) {
        elements.createEventBtn.addEventListener('click', openEventModal);
    }
    
    if (elements.eventForm) {
        elements.eventForm.addEventListener('submit', handleEventSubmit);
    }
    
    if (elements.modalClose) {
        elements.modalClose.addEventListener('click', closeEventModal);
    }
    
    // Close modal on background click
    if (elements.eventModal) {
        elements.eventModal.addEventListener('click', (e) => {
            if (e.target === elements.eventModal) {
                closeEventModal();
            }
        });
    }
    
    // Login button
    if (elements.loginBtn) {
        elements.loginBtn.addEventListener('click', handleLogin);
    }
    
    // Invite button
    if (elements.inviteBtn) {
        elements.inviteBtn.addEventListener('click', () => {
            alert('Invite feature coming soon! Share with your crew: 🌊 Join ShoreSquad today!');
        });
    }
}

function openEventModal() {
    elements.eventModal.classList.add('active');
    elements.eventModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('eventDate').value = today;
}

function closeEventModal() {
    elements.eventModal.classList.remove('active');
    elements.eventModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    elements.eventForm.reset();
}

function handleEventSubmit(e) {
    e.preventDefault();
    
    const eventName = document.getElementById('eventName').value;
    const eventDate = document.getElementById('eventDate').value;
    const eventTime = document.getElementById('eventTime').value;
    const eventDescription = document.getElementById('eventDescription').value;
    
    const newEvent = {
        id: appState.events.length + 1,
        name: eventName,
        date: eventDate,
        time: eventTime,
        description: eventDescription,
        lat: appState.currentLocation.lat + (Math.random() - 0.5) * 0.1,
        lng: appState.currentLocation.lng + (Math.random() - 0.5) * 0.1,
        participants: 1,
        impact: 0
    };
    
    appState.events.push(newEvent);
    
    // Add marker to map
    if (appState.map) {
        L.marker([newEvent.lat, newEvent.lng])
            .addTo(appState.map)
            .bindPopup(`<strong>${newEvent.name}</strong><br>${newEvent.date} at ${newEvent.time}`);
    }
    
    closeEventModal();
    showNotification(`✅ Event "${eventName}" created!`);
    
    // Update localStorage
    saveLocalStorage();
}

// ===================================
// USER PROFILE & LOGIN
// ===================================

function handleLogin() {
    appState.user.isLoggedIn = !appState.user.isLoggedIn;
    
    if (appState.user.isLoggedIn) {
        appState.user.name = 'Ocean Guardian';
        appState.user.avatar = '🏄';
        appState.user.cleanupCount = Math.floor(Math.random() * 10) + 5;
        appState.user.impactValue = appState.user.cleanupCount * 15;
        appState.user.streak = Math.floor(Math.random() * 7) + 1;
        elements.loginBtn.textContent = 'Logout';
    } else {
        appState.user.name = 'Beach Lover';
        appState.user.avatar = '👤';
        appState.user.cleanupCount = 0;
        appState.user.impactValue = 0;
        appState.user.streak = 0;
        elements.loginBtn.textContent = 'Login / Sign Up';
    }
    
    updateUIState();
    saveLocalStorage();
}

function updateUIState() {
    elements.userName.textContent = appState.user.name;
    elements.userAvatar.textContent = appState.user.avatar;
    elements.cleanupCount.textContent = appState.user.cleanupCount;
    elements.impactValue.textContent = appState.user.impactValue + ' kg';
    elements.streakCount.textContent = appState.user.streak + ' days';
}

// ===================================
// NOTIFICATIONS
// ===================================

function showNotification(message) {
    const count = parseInt(elements.notificationBadge.textContent) + 1;
    elements.notificationBadge.textContent = count;
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #0066CC, #00BCD4);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 300;
        animation: slideUp 0.3s ease-in-out;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease-in-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

if (elements.notificationBtn) {
    elements.notificationBtn.addEventListener('click', () => {
        elements.notificationBadge.textContent = '0';
    });
}

// ===================================
// LOCAL STORAGE & PERSISTENCE
// ===================================

function saveLocalStorage() {
    localStorage.setItem('shoreSquadState', JSON.stringify(appState));
}

function loadLocalStorage() {
    const saved = localStorage.getItem('shoreSquadState');
    if (saved) {
        const loadedState = JSON.parse(saved);
        Object.assign(appState, loadedState);
    }
}

// ===================================
// SERVICE WORKER REGISTRATION (PWA)
// ===================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => console.log('ServiceWorker registered:', registration))
            .catch(error => console.log('ServiceWorker registration failed:', error));
    }
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce utility for throttling events
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Format date helper
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-SG', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

console.log('🌊 ShoreSquad App Ready!');
