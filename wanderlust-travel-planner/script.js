// Data for recommendations
const recommendations = [
    {
        id: 1,
        name: 'Kyoto',
        country: 'Japan',
        tags: 'Culture • Zen',
        img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
        description: 'Explore the heart of traditional Japan, where ancient temples meet serene gardens.'
    },
    {
        id: 2,
        name: 'Santorini',
        country: 'Greece',
        tags: 'Luxury • View',
        img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
        description: 'Famous for its stunning sunsets, whitewashed buildings, and crystal blue waters.'
    },
    {
        id: 3,
        name: 'Bali',
        country: 'Indonesia',
        tags: 'Nature • Wellness',
        img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        description: 'A tropical paradise offering a mix of surfing, yoga, and vibrant local culture.'
    },
    {
        id: 4,
        name: 'Zermatt',
        country: 'Switzerland',
        tags: 'Adventure • Ski',
        img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        description: 'A car-free village at the foot of the Matterhorn, perfect for mountain lovers.'
    }
];

// DOM Elements
const grid = document.getElementById('recommendationsGrid');
const searchBtn = document.getElementById('searchBtn');
const destinationInput = document.getElementById('destinationInput');
const detailsPanel = document.getElementById('detailsPanel');
const closePanel = document.getElementById('closePanel');
const tabLinks = document.querySelectorAll('.tab-link');
const tabContents = document.querySelectorAll('.tab-content');

// Initialize
function init() {
    renderRecommendations(recommendations);
    setupEventListeners();
    setupScrollReveal();
    lucide.createIcons();
}

function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));
}

function renderRecommendations(data) {
    grid.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card animate-up';
        card.innerHTML = `
            <div class="card-img" style="background-image: url('${item.img}')"></div>
            <div class="tag">${item.tags}</div>
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
        `;
        card.onclick = () => openDestination(item.name, item.country);
        grid.appendChild(card);
    });
}

function setupEventListeners() {
    searchBtn.onclick = () => {
        const query = destinationInput.value.trim();
        if (query) {
            openDestination(query, 'Global');
        }
    };

    closePanel.onclick = () => {
        detailsPanel.classList.remove('active');
    };

    tabLinks.forEach(link => {
        link.onclick = () => {
            const tabId = link.getAttribute('data-tab');
            switchTab(tabId);
        };
    });
}

function switchTab(tabId) {
    tabLinks.forEach(l => l.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(`${tabId}Tab`).classList.add('active');
}

async function openDestination(name, country) {
    document.getElementById('panelTitle').innerText = name;
    document.getElementById('panelSubtitle').innerText = country;
    detailsPanel.classList.add('active');
    
    // Reset tabs
    switchTab('itinerary');

    // Show loading state
    setLoadingState();

    // In a real app, these would fetch from APIs
    try {
        const news = await fetchNews(name);
        const itinerary = await fetchItinerary(name);
        const guidelines = getGuidelines(name);

        renderItinerary(itinerary);
        renderNews(news);
        renderGuidelines(guidelines);
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function setLoadingState() {
    ['itineraryContent', 'newsContent', 'guidelinesContent'].forEach(id => {
        document.getElementById(id).innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Gathering latest travel intelligence...</p>
            </div>
        `;
    });
}

// Real-world data repository (Pre-fetched for demo)
const destinationData = {
    'Kyoto': {
        itinerary: [
            { day: 1, title: 'Classic Eastern Kyoto', desc: 'Explore Sannenzaka, Ninenzaka, and the iconic Kiyomizu-dera Temple.' },
            { day: 2, title: 'Markets & Imperial History', desc: 'Visit Nishiki Market and the Kyoto Imperial Palace grounds.' },
            { day: 3, title: 'Arashiyama Bamboo Grove', desc: 'Walk through the bamboo forest and visit Tenryu-ji Temple.' },
            { day: 4, title: 'Fushimi Inari Taisha', desc: 'Hike through thousands of vermilion torii gates at sunrise.' }
        ],
        news: [
            { title: 'New Tourist Tax introduced for Gion district to manage crowds', date: 'May 1, 2026' },
            { title: 'Kyoto Cherry Blossom peak predicted for early April', date: 'April 15, 2026' },
            { title: 'High-speed rail expansion connects Kyoto to northern regions', date: 'March 10, 2026' }
        ],
        guidelines: {
            carry: ['Comfortable walking shoes', 'Suica/Pasmo IC Card', 'Pocket Wi-Fi', 'Reusable water bottle'],
            rules: ['Do not touch Geikos/Maikos', 'Remove shoes in temples', 'Keep noise levels low in residential areas'],
            health: ['Hydration is key in summer', 'Stay updated on local heat advisories']
        }
    },
    'Santorini': {
        itinerary: [
            { day: 1, title: 'Fira & The Caldera Rim', desc: 'Stroll from Fira to Imerovigli for stunning cliffside views.' },
            { day: 2, title: 'Oia & Ammoudi Bay', desc: 'Beat the crowds in Oia and enjoy fresh seafood at Ammoudi.' },
            { day: 3, title: 'Volcanic History', desc: 'Visit Akrotiri ruins and relax on the unique Red Beach.' },
            { day: 4, title: 'Catamaran Sunset Cruise', desc: 'Sail around the caldera and see the hot springs from the water.' }
        ],
        news: [
            { title: 'EES Digital Border System now operational at Thira Airport', date: 'April 2026' },
            { title: 'Santorini limits cruise passengers to 8,000 per day', date: 'March 2026' },
            { title: 'Seismic activity reports show island stability is at 100%', date: 'Jan 2026' }
        ],
        guidelines: {
            carry: ['High SPF Sunscreen', 'Sun hat', 'Sturdy sandals (not flip-flops for hills)', 'European adapter'],
            rules: ['Do not ride donkeys (welfare concern)', 'Respect blue-domed church privacy', 'Book restaurants 2 months ahead'],
            health: ['Tap water is not potable - buy bottled', 'Emergency number is 112']
        }
    }
};

// Mocking API Calls with simulation
async function fetchNews(destination) {
    await new Promise(r => setTimeout(r, 1000));
    const data = destinationData[destination] || destinationData['Kyoto']; // Fallback for demo
    return data.news;
}

async function fetchItinerary(destination) {
    await new Promise(r => setTimeout(r, 1500));
    const data = destinationData[destination] || destinationData['Kyoto'];
    return data.itinerary;
}

function getGuidelines(destination) {
    return (destinationData[destination] || destinationData['Kyoto']).guidelines;
}

function renderItinerary(data) {
    const container = document.getElementById('itineraryContent');
    container.innerHTML = '';
    data.forEach(item => {
        container.innerHTML += `
            <div class="itinerary-step">
                <h4>Day ${item.day}: ${item.title}</h4>
                <p>${item.desc}</p>
            </div>
        `;
    });
}

function renderNews(data) {
    const container = document.getElementById('newsContent');
    container.innerHTML = '';
    data.forEach(item => {
        container.innerHTML += `
            <div class="news-item">
                <h4>${item.title}</h4>
                <p style="font-size: 0.8rem; color: var(--primary)">${item.date}</p>
            </div>
        `;
    });
}

function renderGuidelines(data) {
    const container = document.getElementById('guidelinesContent');
    container.innerHTML = `
        <div style="margin-bottom: 2rem">
            <h4 style="margin-bottom: 1rem; color: var(--primary)">Essential Packing</h4>
            <ul style="list-style: none">
                ${data.carry.map(i => `<li>✔ ${i}</li>`).join('')}
            </ul>
        </div>
        <div style="margin-bottom: 2rem">
            <h4 style="margin-bottom: 1rem; color: var(--primary)">Local Etiquette</h4>
            <ul style="list-style: none">
                ${data.rules.map(i => `<li>◈ ${i}</li>`).join('')}
            </ul>
        </div>
    `;
}

// Start the app
init();
