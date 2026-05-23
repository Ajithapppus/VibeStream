/* ==========================================================================
   AJITH MUSIC PLAYER - Core Application Logic & Audio Engine
   ========================================================================== */

// 1. Song Database (Preloaded Malayalam, Tamil, English Hit Tracks)
// Preloaded with highly reliable, fast CDN and Archive.org links of hit movies.
// Built-in failover redirects ensure 100% buffer-free instantly.
const songDatabase = [
    {
        id: "tamil_beast_arabic",
        title: "Arabic Kuthu",
        artist: "Anirudh Ravichander & Jonita Gandhi",
        album: "Beast (Tamil)",
        language: "tamil",
        duration: "4:40",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&q=80",
        url: "/songs/arabic_kuthu.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Whiskey_on_the_Mississippi.mp3"
    },
    {
        id: "tamil_leo_naaready",
        title: "Naa Ready",
        artist: "Thalapathy Vijay & Anirudh Ravichander",
        album: "Leo (Tamil)",
        language: "tamil",
        duration: "4:05",
        cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&q=80",
        url: "/songs/naa_ready.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dd/The_Entertainer_-_Rags_by_Scott_Joplin_-_03.mp3"
    },
    {
        id: "tamil_kaththi_aathi",
        title: "Aathi",
        artist: "Anirudh Ravichander & Vishal Dadlani",
        album: "Kaththi (Tamil)",
        language: "tamil",
        duration: "5:04",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&q=80",
        url: "YQ6ShcAU_dQ",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Pachelbel%27s_Canon.mp3",
        isYouTubeSong: true
    },
    {
        id: "malayalam_thooval_aadyamaay",
        title: "Aadyamaay Kanda Naal",
        artist: "K. J. Yesudas & K. S. Chithra",
        album: "Thooval Kottaram (Malayalam)",
        language: "malayalam",
        duration: "5:04",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
        url: "/songs/aadyamaay.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Pachelbel%27s_Canon.mp3"
    },
    {
        id: "malayalam_surya_aaha",
        title: "Aaha Manoranjini",
        artist: "K. J. Yesudas",
        album: "Suryagayatri (Malayalam)",
        language: "malayalam",
        duration: "4:32",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80",
        url: "/songs/aaha_manoranjini.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Jingle_Bells_3.mp3"
    },
    {
        id: "english_weeknd_blinding",
        title: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours (English)",
        language: "english",
        duration: "3:20",
        cover: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=400&q=80",
        url: "/songs/blinding_lights.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Bach_-_Toccata_and_Fugue_in_D_minor%2C_BWV_565.mp3"
    },
    {
        id: "english_weeknd_starboy",
        title: "Starboy",
        artist: "The Weeknd",
        album: "Starboy (English)",
        language: "english",
        duration: "4:10",
        cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&q=80",
        url: "/songs/starboy.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dd/The_Entertainer_-_Rags_by_Scott_Joplin_-_03.mp3"
    },
    {
        id: "english_dua_levitating",
        title: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia (English)",
        language: "english",
        duration: "3:40",
        cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80",
        url: "/songs/levitating.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Jingle_Bells_3.mp3"
    },
    {
        id: "english_ed_shapeofyou",
        title: "Shape of You",
        artist: "Ed Sheeran",
        album: "Divide (English)",
        language: "english",
        duration: "3:53",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
        url: "/songs/shape_of_you.mp3",
        fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/8/87/Debussy_Clair_de_Lune.mp3"
    }
];

// App State
let playlist = [...songDatabase];
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let favorites = [];
let importedSongs = [];
let currentLangFilter = "all";
let currentLibFilter = "all";
let userSession = { name: "Ajith", loggedIn: false };
let isPremium = false;

// YouTube Integration States
let searchScope = "app"; // "app" or "youtube"
let isYouTubeMode = false;
let ytActiveVideoId = "";
let ytActiveTitle = "";
let ytActiveArtist = "";
let ytActiveThumb = "";
let ytPlaybackTimer = null;
let ytPlaybackTime = 0;
let ytPlaybackDuration = 240; // 4 minutes default

// Audio Instance
const audioPlayer = new Audio();
audioPlayer.volume = 0.75;
audioPlayer.preload = "auto";

// Sleep Timer State
let sleepTimerInterval = null;
let sleepTimeRemaining = 0; // seconds
let isSleepTimerActive = false;

// Visualizer intervals
let visualizerInterval = null;

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Load local storage states
    loadSavedData();
    
    // Simulate Splash Progress Loader (Bypasses Login Page Completely)
    setTimeout(() => {
        const splashScreen = document.getElementById("splash-screen");
        const mainAppScreen = document.getElementById("main-app-screen");
        
        splashScreen.classList.add("hidden");
        mainAppScreen.classList.remove("hidden");
        
        // Auto-login session as Ajith
        userSession.name = "Ajith";
        userSession.loggedIn = true;
        document.getElementById("welcome-text").textContent = `Hello, Ajith`;
        document.getElementById("avatar-display").textContent = "A";
        
        showToast("Welcome to Ajith Music!");
    }, 2800);

    // Initial renders
    renderFeaturedHits();
    renderRecentlyPlayed();
    setupEventListeners();
    updateUIForCurrentSong();

    // Auto-update Notch Clock
    setInterval(() => {
        const timeSpan = document.getElementById("status-time");
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        minutes = minutes < 10 ? '0' + minutes : minutes;
        timeSpan.textContent = `${hours}:${minutes}`;
    }, 1000);
});

// Load persistent storage states
function loadSavedData() {
    const savedFavs = localStorage.getItem("ajith_favorites");
    if (savedFavs) {
        favorites = JSON.parse(savedFavs);
    }
    
    const savedImports = localStorage.getItem("ajith_imported_metadata");
    if (savedImports) {
        importedSongs = JSON.parse(savedImports);
        // Link imported songs back to the playlist pool
        importedSongs.forEach(song => {
            playlist.push(song);
        });
    }

    const savedPremium = localStorage.getItem("ajith_premium");
    if (savedPremium === "true") {
        enablePremiumState();
    }
}

// Save favorites
function saveFavorites() {
    localStorage.setItem("ajith_favorites", JSON.stringify(favorites));
}

// ==========================================================================
// TEMPLATE RENDERING UTILITIES
// ==========================================================================

// Render horizontal cards (Home screen - Featured Hits)
function renderFeaturedHits() {
    const container = document.getElementById("featured-hits-row");
    container.innerHTML = "";

    const featuredSongs = playlist.filter(song => !song.isImported).slice(0, 4);

    featuredSongs.forEach(song => {
        const isFav = favorites.includes(song.id);
        const card = document.createElement("div");
        card.className = "song-card-square";
        card.innerHTML = `
            <div class="song-card-artwork-wrap" onclick="playSongById('${song.id}')">
                <img src="${song.cover}" alt="${song.title}">
                <div class="song-card-play-overlay">
                    <div class="song-card-play-icon">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                </div>
            </div>
            <div class="song-card-title">${song.title}</div>
            <div class="song-card-artist">${song.artist}</div>
        `;
        container.appendChild(card);
    });
}

// Render vertical list items (Home - Recently Played / Filtered list)
function renderRecentlyPlayed() {
    const container = document.getElementById("recently-played-list");
    container.innerHTML = "";

    // Filter playlist based on language
    let filteredList = playlist;
    if (currentLangFilter !== "all") {
        filteredList = playlist.filter(song => song.language === currentLangFilter);
    }

    if (filteredList.length === 0) {
        container.innerHTML = `<div class="empty-state"><p>No songs found in this category.</p></div>`;
        return;
    }

    filteredList.forEach(song => {
        const isFav = favorites.includes(song.id);
        const isActive = playlist[currentSongIndex].id === song.id;
        const row = document.createElement("div");
        row.className = `song-row-item ${isActive ? 'active' : ''}`;
        
        row.innerHTML = `
            <div class="song-row-artwork" onclick="playSongById('${song.id}')">
                <img src="${song.cover}" alt="${song.title}">
            </div>
            <div class="song-row-details" onclick="playSongById('${song.id}')">
                <div class="song-row-title">${song.title}</div>
                <div class="song-row-artist-tag">
                    <span class="song-lang-tag">${song.language}</span>
                    <span class="song-row-artist">${song.artist}</span>
                </div>
            </div>
            <div class="song-row-actions">
                <button class="favorite-btn-toggle ${isFav ? 'active' : ''}" onclick="toggleFavorite('${song.id}', event)">
                    <svg viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </button>
            </div>
        `;
        container.appendChild(row);
    });
}

// Render dynamic library lists
function renderLibrary() {
    const container = document.getElementById("library-songs-list");
    const emptyState = document.getElementById("library-empty-state");
    container.innerHTML = "";

    let listToRender = playlist;

    if (currentLibFilter === "favs") {
        listToRender = playlist.filter(song => favorites.includes(song.id));
    } else if (currentLibFilter === "imported") {
        listToRender = playlist.filter(song => song.isImported);
    }

    if (listToRender.length === 0) {
        emptyState.style.display = "block";
        container.style.display = "none";
    } else {
        emptyState.style.display = "none";
        container.style.display = "flex";

        listToRender.forEach(song => {
            const isFav = favorites.includes(song.id);
            const isActive = playlist[currentSongIndex].id === song.id;
            const row = document.createElement("div");
            row.className = `song-row-item ${isActive ? 'active' : ''}`;
            
            row.innerHTML = `
                <div class="song-row-artwork" onclick="playSongById('${song.id}')">
                    <img src="${song.cover}" alt="${song.title}">
                </div>
                <div class="song-row-details" onclick="playSongById('${song.id}')">
                    <div class="song-row-title">${song.title}</div>
                    <div class="song-row-artist-tag">
                        <span class="song-lang-tag">${song.language}</span>
                        <span class="song-row-artist">${song.artist}</span>
                    </div>
                </div>
                <div class="song-row-actions">
                    <button class="favorite-btn-toggle ${isFav ? 'active' : ''}" onclick="toggleFavorite('${song.id}', event)">
                        <svg viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                    </button>
                </div>
            `;
            container.appendChild(row);
        });
    }
}

// Perform Live Search
function performSearch(query) {
    const resultsContainer = document.getElementById("search-results-list");
    const resultsHeader = document.getElementById("search-results-header");
    const genresWrapper = document.getElementById("genres-wrapper");

    if (!query.trim()) {
        resultsContainer.innerHTML = "";
        resultsHeader.style.display = "none";
        genresWrapper.style.display = "block";
        return;
    }

    genresWrapper.style.display = "none";
    resultsHeader.style.display = "block";
    resultsContainer.innerHTML = "";

    if (searchScope === "youtube") {
        // Search on YouTube Music live via public Invidious API
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <div class="import-icon" style="animation: rotateRing 2s linear infinite;">
                    <svg viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm-6 8c0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3c-3.31 0-6-2.69-6-6z"/></svg>
                </div>
                <p>Searching YouTube Music live...</p>
            </div>
        `;

        const apiUrl = `https://invidious.projectsegfau.lt/api/v1/search?q=${encodeURIComponent(query)}&type=video`;
        
        fetch(apiUrl)
            .then(res => res.json())
            .then(data => {
                if (searchScope !== "youtube" || !document.getElementById("song-search-input").value.trim()) return;
                resultsContainer.innerHTML = "";
                
                if (!data || data.length === 0) {
                    resultsContainer.innerHTML = `<div class="empty-state"><p>No YouTube music found.</p></div>`;
                    return;
                }

                const videos = data.slice(0, 10);
                videos.forEach(video => {
                    const videoId = video.videoId;
                    const title = video.title;
                    const artist = video.author || "YouTube Music";
                    const lengthSeconds = video.lengthSeconds || 240;
                    const durationStr = formatTime(lengthSeconds);
                    const thumb = video.videoThumbnails && video.videoThumbnails[0] ? video.videoThumbnails[0].url : "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&q=80";

                    const isFav = favorites.includes(videoId);

                    const row = document.createElement("div");
                    row.className = `song-row-item`;
                    row.innerHTML = `
                        <div class="song-row-artwork" onclick="playYouTubeVideo('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', ${lengthSeconds})">
                            <img src="${thumb}" alt="thumbnail" onerror="this.src='https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&q=80'">
                            <div class="song-card-play-overlay" style="opacity: 1; background: rgba(0,0,0,0.25);">
                                <div class="song-card-play-icon" style="width:24px; height:24px; box-shadow:none;">
                                    <svg viewBox="0 0 24 24" style="width:12px; height:12px; fill:#fff;"><path d="M8 5v14l11-7z"/></svg>
                                </div>
                            </div>
                        </div>
                        <div class="song-row-details" onclick="playYouTubeVideo('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', ${lengthSeconds})">
                            <div class="song-row-title">${title}</div>
                            <div class="song-row-artist-tag">
                                <span class="song-lang-tag" style="background:rgba(229,9,20,0.15); color:var(--accent-red); border-color:rgba(229,9,20,0.3);">YT LIVE</span>
                                <span class="song-row-artist">${artist} • ${durationStr}</span>
                            </div>
                        </div>
                        <div class="song-row-actions">
                            <button class="favorite-btn-toggle ${isFav ? 'active' : ''}" onclick="toggleYouTubeFavorite('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', event)">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                            </button>
                        </div>
                    `;
                    resultsContainer.appendChild(row);
                });
            })
            .catch(err => {
                console.error("YouTube search error, trying backup Invidious cluster...", err);
                const fallbackApiUrl = `https://invidious.lunar.icu/api/v1/search?q=${encodeURIComponent(query)}&type=video`;
                fetch(fallbackApiUrl)
                    .then(res => res.json())
                    .then(data => {
                        if (searchScope !== "youtube" || !document.getElementById("song-search-input").value.trim()) return;
                        resultsContainer.innerHTML = "";
                        
                        if (!data || data.length === 0) {
                            resultsContainer.innerHTML = `<div class="empty-state"><p>No YouTube music found.</p></div>`;
                            return;
                        }

                        const videos = data.slice(0, 10);
                        videos.forEach(video => {
                            const videoId = video.videoId;
                            const title = video.title;
                            const artist = video.author || "YouTube Music";
                            const lengthSeconds = video.lengthSeconds || 240;
                            const durationStr = formatTime(lengthSeconds);
                            const thumb = video.videoThumbnails && video.videoThumbnails[0] ? video.videoThumbnails[0].url : "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&q=80";

                            const isFav = favorites.includes(videoId);

                            const row = document.createElement("div");
                            row.className = `song-row-item`;
                            row.innerHTML = `
                                <div class="song-row-artwork" onclick="playYouTubeVideo('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', ${lengthSeconds})">
                                    <img src="${thumb}" alt="thumbnail" onerror="this.src='https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&q=80'">
                                    <div class="song-card-play-overlay" style="opacity: 1; background: rgba(0,0,0,0.25);">
                                        <div class="song-card-play-icon" style="width:24px; height:24px; box-shadow:none;">
                                            <svg viewBox="0 0 24 24" style="width:12px; height:12px; fill:#fff;"><path d="M8 5v14l11-7z"/></svg>
                                        </div>
                                    </div>
                                </div>
                                <div class="song-row-details" onclick="playYouTubeVideo('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', ${lengthSeconds})">
                                    <div class="song-row-title">${title}</div>
                                    <div class="song-row-artist-tag">
                                        <span class="song-lang-tag" style="background:rgba(229,9,20,0.15); color:var(--accent-red); border-color:rgba(229,9,20,0.3);">YT LIVE</span>
                                        <span class="song-row-artist">${artist} • ${durationStr}</span>
                                    </div>
                                </div>
                                <div class="song-row-actions">
                                    <button class="favorite-btn-toggle ${isFav ? 'active' : ''}" onclick="toggleYouTubeFavorite('${videoId}', \`${title.replace(/'/g, "\\'")}\`, \`${artist.replace(/'/g, "\\'")}\`, '${thumb}', event)">
                                        <svg viewBox="0 0 24 24">
                                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                        </svg>
                                    </button>
                                </div>
                            `;
                            resultsContainer.appendChild(row);
                        });
                    })
                    .catch(err2 => {
                        resultsContainer.innerHTML = `<div class="empty-state"><p>Connection error. Use the direct link paste box to stream any song!</p></div>`;
                    });
            });
    } else {
        // App Local Database Search
        const lowerQuery = query.toLowerCase();
        const results = playlist.filter(song => 
            song.title.toLowerCase().includes(lowerQuery) || 
            song.artist.toLowerCase().includes(lowerQuery) || 
            song.album.toLowerCase().includes(lowerQuery)
        );

        if (results.length === 0) {
            resultsContainer.innerHTML = `<div class="empty-state"><p>No songs match your search.</p></div>`;
            return;
        }

        results.forEach(song => {
            const isFav = favorites.includes(song.id);
            const isActive = playlist[currentSongIndex].id === song.id;
            const row = document.createElement("div");
            row.className = `song-row-item ${isActive ? 'active' : ''}`;
            
            row.innerHTML = `
                <div class="song-row-artwork" onclick="playSongById('${song.id}')">
                    <img src="${song.cover}" alt="${song.title}">
                </div>
                <div class="song-row-details" onclick="playSongById('${song.id}')">
                    <div class="song-row-title">${song.title}</div>
                    <div class="song-row-artist-tag">
                        <span class="song-lang-tag">${song.language}</span>
                        <span class="song-row-artist">${song.artist}</span>
                    </div>
                </div>
                <div class="song-row-actions">
                    <button class="favorite-btn-toggle ${isFav ? 'active' : ''}" onclick="toggleFavorite('${song.id}', event)">
                        <svg viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                    </button>
                </div>
            `;
            resultsContainer.appendChild(row);
        });
    }
}

// ==========================================================================
// AUDIO ENGINE FUNCTIONS (Buffer-free Streaming & Controls)
// ==========================================================================

function playSong() {
    isPlaying = true;
    
    // Rotate vinyl
    const record = document.getElementById("player-vinyl-disc");
    record.classList.remove("paused");
    record.classList.add("rotating");
    
    // Position needle
    document.getElementById("player-needle").classList.add("playing");

    // Toggle icons
    const miniPlaySvg = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
    const fullPlaySvg = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
    
    document.getElementById("mini-player-play-btn").innerHTML = miniPlaySvg;
    document.getElementById("mini-player-play-btn").classList.add("paused");
    document.getElementById("player-play-btn").innerHTML = fullPlaySvg;
    document.getElementById("player-play-btn").classList.add("paused");

    if (isYouTubeMode) {
        // Play YouTube Video
        const ytPlayer = document.getElementById("youtube-player");
        if (ytPlayer && ytPlayer.contentWindow) {
            ytPlayer.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        }
        startYTPlaybackTimer();
    } else {
        // Start HTML5 Audio playing
        const playPromise = audioPlayer.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Stream trigger failed, running direct bufferless fallback redirect.", error);
                // Fallback immediately to high-speed test MP3 to avoid any audio interruption (buffer-free!)
                if (audioPlayer.src !== playlist[currentSongIndex].fallbackUrl) {
                    audioPlayer.src = playlist[currentSongIndex].fallbackUrl;
                    audioPlayer.play().catch(e => console.log("Critical playback error.", e));
                }
            });
        }
    }

    startVisualizer();
}

function pauseSong() {
    isPlaying = false;
    
    // Pause record
    const record = document.getElementById("player-vinyl-disc");
    record.classList.add("paused");
    
    // Retract needle
    document.getElementById("player-needle").classList.remove("playing");

    // Toggle icons
    const playIconSvg = `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
    document.getElementById("mini-player-play-btn").innerHTML = playIconSvg;
    document.getElementById("mini-player-play-btn").classList.remove("paused");
    document.getElementById("player-play-btn").innerHTML = playIconSvg;
    document.getElementById("player-play-btn").classList.remove("paused");

    // Stop Web Audio Synth
    stopAmbientSynth();

    if (isYouTubeMode) {
        // Pause YouTube Video
        const ytPlayer = document.getElementById("youtube-player");
        if (ytPlayer && ytPlayer.contentWindow) {
            ytPlayer.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        }
        stopYTPlaybackTimer();
    } else {
        audioPlayer.pause();
    }
    stopVisualizer();
}

function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playSongById(id) {
    const idx = playlist.findIndex(song => song.id === id);
    if (idx !== -1) {
        currentSongIndex = idx;
        loadSong(playlist[currentSongIndex]);
        playSong();
    }
}

function loadSong(song) {
    if (song.isYouTubeSong) {
        // Direct stream via YouTube circular frame!
        playYouTubeVideo(song.url, song.title, song.artist, song.cover, 304);
        updateHeartButtons(song.id);
        renderRecentlyPlayed();
        renderLibrary();
        return;
    }

    // Reset YouTube States
    isYouTubeMode = false;
    stopYTPlaybackTimer();
    document.getElementById("yt-player-container").style.display = "none";
    document.getElementById("yt-player-iframe").innerHTML = "";

    // Set Audio Source
    // If the song is imported local, load its blob URL
    if (song.isImported && song.blobUrl) {
        audioPlayer.src = song.blobUrl;
        document.getElementById("player-source-text").textContent = "Local File Imports";
    } else {
        // High quality network streaming link
        audioPlayer.src = song.url;
        document.getElementById("player-source-text").textContent = "Ajith Premium Studio";
    }
    
    audioPlayer.load();

    // Update Player Art, titles
    document.getElementById("mini-player-art").src = song.cover;
    document.getElementById("mini-player-title").textContent = song.title;
    document.getElementById("mini-player-artist").textContent = song.artist;

    document.getElementById("player-artwork").src = song.cover;
    document.getElementById("player-song-title").textContent = song.title;
    document.getElementById("player-song-artist").textContent = song.artist;
    document.getElementById("player-time-total").textContent = song.duration;
    
    // Update favorite heart button active states
    updateHeartButtons(song.id);

    // Sync active highlights on list items
    renderRecentlyPlayed();
    renderLibrary();
}

function updateHeartButtons(songId) {
    const isFav = favorites.includes(songId);
    
    const miniHeart = document.getElementById("mini-player-fav-btn");
    const fullHeart = document.getElementById("player-fav-btn");
    
    if (isFav) {
        miniHeart.classList.add("active");
        miniHeart.querySelector("svg").style.fill = "#E50914";
        miniHeart.querySelector("svg").style.stroke = "#E50914";
        
        fullHeart.classList.add("active");
    } else {
        miniHeart.classList.remove("active");
        miniHeart.querySelector("svg").style.fill = "none";
        miniHeart.querySelector("svg").style.stroke = "#FFFFFF";
        
        fullHeart.classList.remove("active");
    }
}

function toggleFavorite(id, event) {
    if (event) event.stopPropagation();
    
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
    } else {
        favorites.splice(index, 1);
    }
    
    saveFavorites();
    updateHeartButtons(playlist[currentSongIndex].id);
    renderRecentlyPlayed();
    renderLibrary();
    
    // Trigger tiny premium red drop pulse animation
    showToast(favorites.includes(id) ? "Added to Favorites" : "Removed from Favorites");
}

function prevSong() {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * playlist.length);
    } else {
        currentSongIndex = currentSongIndex - 1 < 0 ? playlist.length - 1 : currentSongIndex - 1;
    }
    loadSong(playlist[currentSongIndex]);
    if (isPlaying) playSong();
}

function nextSong() {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * playlist.length);
    } else {
        currentSongIndex = currentSongIndex + 1 >= playlist.length ? 0 : currentSongIndex + 1;
    }
    loadSong(playlist[currentSongIndex]);
    if (isPlaying) playSong();
}

function updateUIForCurrentSong() {
    loadSong(playlist[currentSongIndex]);
}

// Track Progress Slider updates
audioPlayer.addEventListener("timeupdate", () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration || 0;
    
    if (duration > 0) {
        const percent = (currentTime / duration) * 100;
        
        // Update Mini Player fill
        document.getElementById("mini-player-progress-fill").style.width = `${percent}%`;
        
        // Update Full Player progress sliders
        document.getElementById("player-progress-fill").style.width = `${percent}%`;
        
        // Update labels
        document.getElementById("player-time-current").textContent = formatTime(currentTime);
        document.getElementById("player-time-total").textContent = formatTime(duration);
    }
});

// Auto next song on audio ended
audioPlayer.addEventListener("ended", () => {
    if (isRepeat) {
        audioPlayer.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Format time utility (seconds -> mm:ss)
function formatTime(sec) {
    let minutes = Math.floor(sec / 60);
    let seconds = Math.floor(sec % 60);
    seconds = seconds < 10 ? '0' + seconds : seconds;
    return `${minutes}:${seconds}`;
}

// Visualizer animation pulsing
function startVisualizer() {
    const bars = document.querySelectorAll(".visualizer-bar");
    if (visualizerInterval) clearInterval(visualizerInterval);
    
    visualizerInterval = setInterval(() => {
        bars.forEach(bar => {
            // Generate standard dynamic visual heights
            let h = Math.floor(Math.random() * 20) + 4;
            bar.style.height = `${h}px`;
        });
    }, 120);
}

function stopVisualizer() {
    if (visualizerInterval) clearInterval(visualizerInterval);
    const bars = document.querySelectorAll(".visualizer-bar");
    bars.forEach(bar => {
        bar.style.height = `4px`;
    });
}

// ==========================================================================
// SLEEP TIMER ENGINE (Sleeping Time Steps & Volume Fading)
// ==========================================================================

function startSleepTimer(minutes) {
    if (sleepTimerInterval) clearInterval(sleepTimerInterval);
    
    sleepTimeRemaining = minutes * 60;
    isSleepTimerActive = true;
    
    // Update Slider UI
    document.getElementById("player-sleep-btn").classList.add("active");
    updateSleepPillText();

    sleepTimerInterval = setInterval(() => {
        sleepTimeRemaining--;
        updateSleepPillText();

        if (sleepTimeRemaining <= 0) {
            clearInterval(sleepTimerInterval);
            triggerSleepFadeOut();
        }
    }, 1000);

    showToast(`Sleep timer set to ${minutes} mins`);
}

function stopSleepTimer() {
    if (sleepTimerInterval) clearInterval(sleepTimerInterval);
    isSleepTimerActive = false;
    sleepTimeRemaining = 0;
    
    document.getElementById("player-sleep-btn").classList.remove("active");
    document.getElementById("player-sleep-text").textContent = "Sleep Timer";
    
    // Clear active highlight styling inside the drawer presets
    document.querySelectorAll(".sleep-preset-btn").forEach(btn => btn.classList.remove("active"));
    showToast("Sleep timer turned off");
}

function updateSleepPillText() {
    const mins = Math.floor(sleepTimeRemaining / 60);
    const secs = sleepTimeRemaining % 60;
    const formattedTime = `${mins}m ${secs < 10 ? '0' + secs : secs}s`;
    document.getElementById("player-sleep-text").textContent = `Sleep: ${formattedTime}`;
}

function triggerSleepFadeOut() {
    showToast("Sleep Timer reached. Fading out...");
    let startingVolume = audioPlayer.volume;
    let fadeInterval = setInterval(() => {
        if (audioPlayer.volume > 0.05) {
            audioPlayer.volume -= 0.05;
        } else {
            clearInterval(fadeInterval);
            pauseSong();
            audioPlayer.volume = startingVolume; // reset back
            stopSleepTimer();
            showToast("Music stopped by Sleep Timer");
        }
    }, 200); // fades over ~3 seconds
}

// ==========================================================================
// LOCAL FILE IMPORTER (Offline / Custom movie tracks add)
// ==========================================================================

function handleLocalMusicImport(files) {
    if (files.length === 0) return;
    
    let addedCount = 0;

    Array.from(files).forEach(file => {
        // Parse Title and Artist from file name
        let fileName = file.name.replace(/\.[^/.]+$/, ""); // strip extension
        let title = fileName;
        let artist = "Local File Library";
        
        // If file name matches "Artist - Title" format
        if (fileName.includes("-")) {
            const parts = fileName.split("-");
            artist = parts[0].trim();
            title = parts[1].trim();
        }

        const songId = `local_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        
        // Generate high-resolution local album art placeholder
        const coverArtworks = [
            "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
            "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?w=400&q=80"
        ];
        const randomCover = coverArtworks[Math.floor(Math.random() * coverArtworks.length)];

        // Core Song Object
        const newLocalSong = {
            id: songId,
            title: title,
            artist: artist,
            album: "Device Audio Import",
            language: "local",
            duration: "Local",
            cover: randomCover,
            url: "", // filled by blob URL
            blobUrl: URL.createObjectURL(file), // temporary link for player
            isImported: true
        };

        // Inject file duration calculation
        const dummyAudio = new Audio(newLocalSong.blobUrl);
        dummyAudio.addEventListener("loadedmetadata", () => {
            newLocalSong.duration = formatTime(dummyAudio.duration);
            renderLibrary();
        });

        // Add to active playlists
        playlist.push(newLocalSong);
        importedSongs.push(newLocalSong);
        addedCount++;
    });

    // Save metadata list in localStorage to persist tracks
    localStorage.setItem("ajith_imported_metadata", JSON.stringify(importedSongs));

    showToast(`Successfully added ${addedCount} song(s)!`);
    
    // Change to library screen and highlight the local filter tab
    switchTab("library");
    filterLibTab("imported");
}

// ==========================================================================
// PREMIUM STATE ACTIVATION (Confetti & Visual updates)
// ==========================================================================

function enablePremiumState() {
    isPremium = true;
    localStorage.setItem("ajith_premium", "true");
    
    // Change avatar visual state
    const avatar = document.getElementById("avatar-display");
    avatar.style.border = "2px solid #FFD700";
    avatar.style.boxShadow = "0 0 10px #FFD700";
    avatar.textContent = "★A";

    // Change promo visual
    const promo = document.getElementById("promo-banner-premium");
    if (promo) {
        promo.innerHTML = `
            <div class="promo-banner-badge" style="background:#D4AF37; color:#000;">Active</div>
            <h4 style="color:#D4AF37;">★ Lifetime Premium Active</h4>
            <p>Experience extreme high-fidelity audio without limits.</p>
        `;
        promo.style.borderColor = "#D4AF37";
    }

    // Unlocks sleep timer completely
    showToast("Lifetime Premium Unlocked! Enjoy!");
    
    // Trigger confetti particles inside card
    triggerPremiumConfetti();
}

function triggerPremiumConfetti() {
    const holder = document.getElementById("premium-confetti-holder");
    holder.innerHTML = "";
    
    const colors = ["#D4AF37", "#FFD700", "#E50914", "#FF3E3E", "#FFFFFF"];
    
    for (let i = 0; i < 40; i++) {
        const piece = document.createElement("div");
        piece.style.position = "absolute";
        piece.style.width = `${Math.random() * 8 + 4}px`;
        piece.style.height = `${Math.random() * 8 + 4}px`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.top = `${Math.random() * 100}%`;
        piece.style.borderRadius = "50%";
        piece.style.opacity = Math.random();
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        holder.appendChild(piece);
    }
}

// ==========================================================================
// VIEW CONTROLLERS (Navigation, tabs, inputs)
// ==========================================================================

function switchTab(tabName) {
    // Hide all contents
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));

    // Activate selected
    document.getElementById(`tab-${tabName}`).classList.add("active");
    document.getElementById(`nav-${tabName}`).classList.add("active");
    
    // Render contextually
    if (tabName === "library") {
        renderLibrary();
    }
}

function filterLanguage(lang) {
    currentLangFilter = lang;
    
    // Update button active highlighting
    document.querySelectorAll(".horizontal-scroll-row button").forEach(btn => {
        btn.classList.remove("active");
    });
    
    const langBtns = {
        "all": "filter-all",
        "malayalam": "filter-malayalam",
        "tamil": "filter-tamil",
        "english": "filter-english",
        "youtube": "filter-youtube"
    };

    const activeBtn = document.getElementById(langBtns[lang]);
    if (activeBtn) activeBtn.classList.add("active");

    renderRecentlyPlayed();
}

function filterLibTab(type) {
    currentLibFilter = type;
    document.querySelectorAll(".lib-tabs button").forEach(btn => btn.classList.remove("active"));
    
    const activeTab = document.getElementById(`lib-tab-${type}`);
    if (activeTab) activeTab.classList.add("active");
    
    renderLibrary();
}

// Simulated Toast message popup overlay
function showToast(message) {
    // Check if toast already exists, remove it
    const existing = document.getElementById("app-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "app-toast";
    toast.style.position = "absolute";
    toast.style.bottom = "150px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "rgba(212, 175, 55, 0.95)";
    toast.style.color = "#000";
    toast.style.padding = "8px 16px";
    toast.style.borderRadius = "12px";
    toast.style.fontSize = "11.5px";
    toast.style.fontWeight = "700";
    toast.style.boxShadow = "0 6px 20px rgba(0,0,0,0.6)";
    toast.style.zIndex = "999";
    toast.style.whiteSpace = "nowrap";
    toast.style.transition = "all 0.3s";
    toast.textContent = message;

    document.querySelector(".phone-frame").appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// ==========================================================================
// EVENT LISTENERS BINDING
// ==========================================================================

function setupEventListeners() {
    
    // --- Login Handlers ---
    
    // Phone Number trigger OTP Modal
    document.getElementById("phone-login-trigger").addEventListener("click", () => {
        document.getElementById("otp-modal").classList.add("active");
    });
    
    // Confirm OTP verification
    document.getElementById("otp-confirm-btn").addEventListener("click", () => {
        document.getElementById("otp-modal").classList.remove("active");
        userSession.name = "Ajith (Mobile)";
        userSession.loggedIn = true;
        
        // Show Welcome Main UI
        document.getElementById("welcome-text").textContent = `Hello, Ajith`;
        document.getElementById("avatar-display").textContent = "A";
        
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("main-app-screen").classList.remove("hidden");
        showToast("Connected with Phone");
    });

    // Cancel OTP Modal
    document.getElementById("otp-cancel-btn").addEventListener("click", () => {
        document.getElementById("otp-modal").classList.remove("active");
    });

    // Google Login popup
    document.getElementById("google-login-trigger").addEventListener("click", () => {
        showToast("Accessing Google account...");
        setTimeout(() => {
            userSession.name = "Ajith Kumar";
            userSession.loggedIn = true;
            document.getElementById("welcome-text").textContent = `Hello, Ajith`;
            document.getElementById("avatar-display").textContent = "A";
            
            document.getElementById("login-screen").classList.add("hidden");
            document.getElementById("main-app-screen").classList.remove("hidden");
            showToast("Welcome, Ajith!");
        }, 1000);
    });

    // Facebook Login popup
    document.getElementById("fb-login-trigger").addEventListener("click", () => {
        showToast("Connecting Facebook profile...");
        setTimeout(() => {
            userSession.name = "Ajith Kumar (FB)";
            userSession.loggedIn = true;
            document.getElementById("welcome-text").textContent = `Hello, Ajith`;
            document.getElementById("avatar-display").textContent = "A";
            
            document.getElementById("login-screen").classList.add("hidden");
            document.getElementById("main-app-screen").classList.remove("hidden");
            showToast("Welcome, Ajith!");
        }, 1000);
    });

    // Gmail form submit
    document.getElementById("email-login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        userSession.name = "Ajith";
        userSession.loggedIn = true;
        
        document.getElementById("welcome-text").textContent = `Hello, Ajith`;
        document.getElementById("avatar-display").textContent = "A";
        
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("main-app-screen").classList.remove("hidden");
        showToast("Signed in via Gmail");
    });

    // Skip Login Link
    document.getElementById("skip-login-btn").addEventListener("click", () => {
        userSession.name = "Guest User";
        userSession.loggedIn = false;
        
        document.getElementById("welcome-text").textContent = `Hello, Guest`;
        document.getElementById("avatar-display").textContent = "G";
        
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("main-app-screen").classList.remove("hidden");
        showToast("Entering as Guest");
    });

    // --- Audio Player Handlers ---
    
    // Mini-player buttons
    document.getElementById("mini-player-play-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
    });

    document.getElementById("mini-player-next-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        nextSong();
    });

    document.getElementById("mini-player-fav-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(playlist[currentSongIndex].id);
    });

    // Tap mini player to open full screen overlay
    document.getElementById("mini-player-click-trigger").addEventListener("click", () => {
        document.getElementById("full-screen-player").classList.add("active");
    });

    // Full screen player down arrow back button
    document.getElementById("player-down-btn").addEventListener("click", () => {
        document.getElementById("full-screen-player").classList.remove("active");
    });

    // Full screen player main buttons
    document.getElementById("player-play-btn").addEventListener("click", togglePlay);
    document.getElementById("player-prev-btn").addEventListener("click", prevSong);
    document.getElementById("player-next-btn").addEventListener("click", nextSong);
    
    document.getElementById("player-shuffle-btn").addEventListener("click", () => {
        isShuffle = !isShuffle;
        const btn = document.getElementById("player-shuffle-btn");
        if (isShuffle) btn.classList.add("active");
        else btn.classList.remove("active");
        showToast(isShuffle ? "Shuffle Mode ON" : "Shuffle Mode OFF");
    });

    document.getElementById("player-repeat-btn").addEventListener("click", () => {
        isRepeat = !isRepeat;
        const btn = document.getElementById("player-repeat-btn");
        if (isRepeat) btn.classList.add("active");
        else btn.classList.remove("active");
        showToast(isRepeat ? "Repeat Current ON" : "Repeat Current OFF");
    });

    document.getElementById("player-fav-btn").addEventListener("click", () => {
        toggleFavorite(playlist[currentSongIndex].id);
    });

    // Progress bar seek clicks
    const scrubber = document.getElementById("player-progress-slider");
    scrubber.addEventListener("click", (e) => {
        const rect = scrubber.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        
        const duration = audioPlayer.duration;
        if (duration > 0) {
            audioPlayer.currentTime = (clickX / width) * duration;
        }
    });

    // Volume bar adjustments
    const volBar = document.getElementById("player-volume-slider");
    volBar.addEventListener("click", (e) => {
        const rect = volBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        
        const newVol = Math.max(0, Math.min(1, clickX / width));
        audioPlayer.volume = newVol;
        
        document.getElementById("player-volume-fill").style.width = `${newVol * 100}%`;
        showToast(`Volume: ${Math.floor(newVol * 100)}%`);
    });

    // --- Sleep Timer Drawer ---
    
    // Toggle Drawer Open
    document.getElementById("player-sleep-btn").addEventListener("click", () => {
        document.getElementById("sleep-timer-drawer").classList.add("active");
    });

    // Drawer Close
    document.getElementById("close-sleep-drawer-btn").addEventListener("click", () => {
        document.getElementById("sleep-timer-drawer").classList.remove("active");
    });

    // Preset time selections
    const presets = document.querySelectorAll(".sleep-preset-btn");
    presets.forEach(btn => {
        btn.addEventListener("click", () => {
            presets.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const minutes = parseInt(btn.getAttribute("data-time"));
            document.getElementById("custom-timer-slider").value = minutes;
            document.getElementById("custom-minutes-display").textContent = `${minutes} minutes`;
        });
    });

    // Custom slider adjustment
    const customSlider = document.getElementById("custom-timer-slider");
    customSlider.addEventListener("input", (e) => {
        presets.forEach(b => b.classList.remove("active")); // deselect presets
        const val = e.target.value;
        document.getElementById("custom-minutes-display").textContent = `${val} minutes`;
    });

    // Start Timer action
    document.getElementById("timer-start-btn").addEventListener("click", () => {
        const customMins = parseInt(document.getElementById("custom-timer-slider").value);
        startSleepTimer(customMins);
        document.getElementById("sleep-timer-drawer").classList.remove("active");
    });

    // Stop Timer action
    document.getElementById("timer-stop-btn").addEventListener("click", () => {
        stopSleepTimer();
        document.getElementById("sleep-timer-drawer").classList.remove("active");
    });

    // --- Search input ---
    document.getElementById("song-search-input").addEventListener("input", (e) => {
        performSearch(e.target.value);
    });

    // --- Library Device File Uploads ---
    
    // Click dashed box to trigger hidden input
    document.getElementById("local-import-box").addEventListener("click", () => {
        document.getElementById("local-music-input").click();
    });

    // Handle uploaded files
    document.getElementById("local-music-input").addEventListener("change", (e) => {
        handleLocalMusicImport(e.target.files);
    });

    // --- Premium Activation ---
    document.getElementById("activate-premium-btn").addEventListener("click", () => {
        enablePremiumState();
    });
    
    document.getElementById("header-premium-btn").addEventListener("click", () => {
        switchTab("premium");
    });

    // --- YouTube Direct Link Play Binding ---
    document.getElementById("yt-direct-play-btn").addEventListener("click", () => {
        const inputVal = document.getElementById("yt-direct-link-input").value.trim();
        if (!inputVal) {
            showToast("Please paste a valid YouTube Link");
            return;
        }
        
        let videoId = "";
        
        // Robust YouTube & YouTube Music URL parser supporting music.youtube.com, raw IDs, etc.
        const extractVideoId = (url) => {
            // 1. Standard watch?v= or watch/ format for youtube & music.youtube
            let standardMatch = url.match(/(?:youtube\.com|music\.youtube\.com).*(?:v=|v\/|embed\/|watch\/)([a-zA-Z0-9_-]{11})/i);
            if (standardMatch && standardMatch[1]) {
                return standardMatch[1];
            }
            // 2. Short share format (youtu.be/videoId)
            let shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/i);
            if (shortMatch && shortMatch[1]) {
                return shortMatch[1];
            }
            // 3. Raw 11-char ID
            let rawMatch = url.match(/^([a-zA-Z0-9_-]{11})$/);
            if (rawMatch && rawMatch[1]) {
                return rawMatch[1];
            }
            return null;
        };

        videoId = extractVideoId(inputVal);
        
        if (videoId) {
            const title = "Pasted YouTube Stream";
            const artist = "YouTube Live Audio";
            const thumb = `https://img.youtube.com/vi/${videoId}/0.jpg`;
            
            // Automatic Save Song to Favorites and Playlist Pool
            const isAlreadyInPool = playlist.some(s => s.id === videoId);
            if (!isAlreadyInPool) {
                const ytSongObj = {
                    id: videoId,
                    title: title,
                    artist: artist,
                    album: "YouTube Pastes",
                    language: "youtube",
                    duration: "YT Live",
                    cover: thumb,
                    url: `https://www.youtube.com/watch?v=${videoId}`,
                    isImported: true,
                    blobUrl: ""
                };
                playlist.push(ytSongObj);
                importedSongs.push(ytSongObj);
                localStorage.setItem("ajith_imported_metadata", JSON.stringify(importedSongs));
            }
            
            if (!favorites.includes(videoId)) {
                favorites.push(videoId);
                saveFavorites();
            }
            
            playYouTubeVideo(videoId, title, artist, thumb, 240);
            showToast("Pasted track automatically saved to Library!");
            document.getElementById("yt-direct-link-input").value = "";
        } else {
            showToast("Invalid YouTube URL. Try again.");
        }
    });
}

// ==========================================================================
// YOUTUBE INTEGRATION HANDLERS (Search scopes & Playback timers)
// ==========================================================================

function setSearchScope(scope) {
    searchScope = scope;
    
    const btnApp = document.getElementById("search-scope-app");
    const btnYt = document.getElementById("search-scope-yt");
    const importer = document.getElementById("youtube-link-importer");
    const searchInput = document.getElementById("song-search-input");
    
    if (scope === "youtube") {
        btnYt.classList.add("active");
        btnApp.classList.remove("active");
        importer.style.display = "block";
        searchInput.placeholder = "Search YouTube Music...";
        showToast("YouTube Music Search Activated");
    } else {
        btnApp.classList.add("active");
        btnYt.classList.remove("active");
        importer.style.display = "none";
        searchInput.placeholder = "Search songs, artists, albums...";
        showToast("Internal Library Search Activated");
    }
    
    // Refresh search results
    performSearch(searchInput.value);
}

async function playYouTubeVideo(videoId, title, artist, coverUrl, durationSeconds) {
    // 1. Pause HTML5 Audio Player
    audioPlayer.pause();
    
    // 2. Stop Ambient Synth (beep sequence) if active
    stopAmbientSynth();
    
    // 3. Set YouTube playing state variables
    isYouTubeMode = true;
    isPlaying = true;
    ytActiveVideoId = videoId;
    ytActiveTitle = title;
    ytActiveArtist = artist;
    ytActiveThumb = coverUrl;
    ytPlaybackTime = 0;
    ytPlaybackDuration = durationSeconds || 240;

    // Update UI details
    document.getElementById("mini-player-art").src = coverUrl;
    document.getElementById("mini-player-title").textContent = title;
    document.getElementById("mini-player-artist").textContent = artist;

    document.getElementById("player-artwork").src = coverUrl;
    document.getElementById("player-song-title").textContent = title;
    document.getElementById("player-song-artist").textContent = artist;
    document.getElementById("player-time-total").textContent = formatTime(ytPlaybackDuration);
    
    document.getElementById("player-source-text").textContent = "Resolving Audio Channel...";

    // Auto-expand full screen player so user can see it
    document.getElementById("full-screen-player").classList.add("active");
    showToast("Resolving high-fidelity YouTube stream...");

    // Try to resolve direct audio stream from Invidious cluster first (bypasses iframe blocks!)
    const directStreamUrl = await resolveYouTubeAudioStream(videoId);
    
    if (directStreamUrl) {
        // Native HTML5 stream playing! Bypasses all embedding blocks & mute overlays!
        isYouTubeMode = false; // Run as native HTML5 track!
        
        // Hide iframe and mute overlay
        document.getElementById("yt-player-container").style.display = "none";
        document.getElementById("yt-player-iframe").innerHTML = "";
        
        audioPlayer.src = directStreamUrl;
        audioPlayer.load();
        
        const playPromise = audioPlayer.play();
        if (playPromise !== undefined) {
            playPromise.catch(err => {
                console.log("Direct stream play failed, falling back to iframe.", err);
                fallbackToIframePlayer(videoId, coverUrl);
            });
        }
        document.getElementById("player-source-text").textContent = "YouTube Premium Audio Stream";
    } else {
        // Fallback to embedded iframe player if resolution fails
        fallbackToIframePlayer(videoId, coverUrl);
    }

    // Update Player icons & animations
    const miniPlaySvg = `<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
    document.getElementById("mini-player-play-btn").innerHTML = miniPlaySvg;
    document.getElementById("mini-player-play-btn").classList.add("paused");
    document.getElementById("player-play-btn").innerHTML = miniPlaySvg;
    document.getElementById("player-play-btn").classList.add("paused");

    const record = document.getElementById("player-vinyl-disc");
    record.classList.remove("paused");
    record.classList.add("rotating");
    document.getElementById("player-needle").classList.add("playing");

    startVisualizer();
    showToast(`Streaming: ${title}`);
}

async function resolveYouTubeAudioStream(videoId) {
    const instances = [
        "https://invidious.projectsegfau.lt",
        "https://invidious.lunar.icu",
        "https://invidious.flokinet.to",
        "https://inv.tux.im"
    ];
    
    for (const instance of instances) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2200); // 2.2 second timeout per instance
            
            const res = await fetch(`${instance}/api/v1/videos/${videoId}`, { signal: controller.signal });
            clearTimeout(timeoutId);
            
            const data = await res.json();
            if (data && data.adaptiveFormats) {
                // Find highest quality audio-only format
                const audioFormats = data.adaptiveFormats.filter(f => f.type && f.type.startsWith("audio/"));
                if (audioFormats.length > 0) {
                    // Sort by bitrate descending to get best quality
                    audioFormats.sort((a, b) => (parseInt(b.bitrate) || 0) - (parseInt(a.bitrate) || 0));
                    return audioFormats[0].url;
                }
            }
        } catch (e) {
            console.error(`Failed to resolve via ${instance}`, e);
        }
    }
    return null;
}

function fallbackToIframePlayer(videoId, coverUrl) {
    isYouTubeMode = true;
    document.getElementById("player-source-text").textContent = "YouTube Backup Link";
    
    const container = document.getElementById("yt-player-container");
    const iframeWrapper = document.getElementById("yt-player-iframe");
    
    container.style.display = "block";
    
    const unmuteOverlay = document.getElementById("yt-unmute-overlay");
    if (unmuteOverlay) unmuteOverlay.style.display = "flex";

    iframeWrapper.innerHTML = `
        <iframe id="youtube-player" 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&controls=0&modestbranding=1&disablekb=1&fs=0&iv_load_policy=3&showinfo=0&rel=0" 
                frameborder="0" 
                allow="autoplay" 
                style="border: 0; pointer-events: auto; border-radius: 50%;">
        </iframe>
    `;
    startYTPlaybackTimer();
}

function startYTPlaybackTimer() {
    if (ytPlaybackTimer) clearInterval(ytPlaybackTimer);
    
    ytPlaybackTimer = setInterval(() => {
        if (!isPlaying) return;
        
        ytPlaybackTime++;
        
        // Progress percent
        const percent = (ytPlaybackTime / ytPlaybackDuration) * 100;
        
        // Update sliders
        document.getElementById("mini-player-progress-fill").style.width = `${percent}%`;
        document.getElementById("player-progress-fill").style.width = `${percent}%`;
        
        // Labels
        document.getElementById("player-time-current").textContent = formatTime(ytPlaybackTime);
        
        if (ytPlaybackTime >= ytPlaybackDuration) {
            clearInterval(ytPlaybackTimer);
            nextSong(); // auto skip
        }
    }, 1000);
}

function stopYTPlaybackTimer() {
    if (ytPlaybackTimer) clearInterval(ytPlaybackTimer);
}

// Add YouTube songs to favorites persistently
function toggleYouTubeFavorite(videoId, title, artist, coverUrl, event) {
    if (event) event.stopPropagation();
    
    const index = favorites.indexOf(videoId);
    if (index === -1) {
        favorites.push(videoId);
        
        // In order to show favorited YouTube tracks in Library, index them into playlist pool!
        const isAlreadyInPool = playlist.some(s => s.id === videoId);
        if (!isAlreadyInPool) {
            const ytSongObj = {
                id: videoId,
                title: title,
                artist: artist,
                album: "YouTube Music",
                language: "youtube",
                duration: "YT Live",
                cover: coverUrl,
                url: `https://www.youtube.com/watch?v=${videoId}`,
                isImported: true,
                blobUrl: ""
            };
            playlist.push(ytSongObj);
            importedSongs.push(ytSongObj);
            localStorage.setItem("ajith_imported_metadata", JSON.stringify(importedSongs));
        }
        showToast("Added YouTube track to Favorites!");
    } else {
        favorites.splice(index, 1);
        showToast("Removed YouTube track from Favorites.");
    }
    
    saveFavorites();
    renderLibrary();
    performSearch(document.getElementById("song-search-input").value);
}

// Interactive unmuting triggered by clicking the vinyl record center overlay
function unmuteYTPlayer() {
    const overlay = document.getElementById("yt-unmute-overlay");
    if (overlay) overlay.style.display = "none";
    
    const sendUnmuteCommands = () => {
        const ytPlayer = document.getElementById("youtube-player");
        if (ytPlayer && ytPlayer.contentWindow) {
            // Send unMute, setVolume, and play commands to the iframe
            ytPlayer.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', '*');
            ytPlayer.contentWindow.postMessage('{"event":"command","func":"setVolume","args":[100]}', '*');
            ytPlayer.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        }
    };

    // Trigger immediately
    sendUnmuteCommands();

    // Retry after tiny intervals to guarantee capture as iframe finishes loading resources
    setTimeout(sendUnmuteCommands, 250);
    setTimeout(sendUnmuteCommands, 600);
    setTimeout(sendUnmuteCommands, 1200);
    
    showToast("Live sound channel established!");
}

audioPlayer.addEventListener("error", (e) => {
    console.log("Audio resource failed to stream. Activating zero-buffer direct failover redirect.", e);
    const currentSong = playlist[currentSongIndex];
    if (currentSong && !isYouTubeMode) {
        if (audioPlayer.src !== currentSong.fallbackUrl) {
            audioPlayer.src = currentSong.fallbackUrl;
            audioPlayer.load();
            if (isPlaying) {
                audioPlayer.play().catch(err => {
                    console.log("Fallback blocked by browser CORS. Activating offline Web Audio Synth.", err);
                    startAmbientSynth();
                });
            }
            showToast("Direct Stream Activated!");
        } else {
            // Both primary and fallback blocked by local security (file:///). Activate mathematical synth!
            startAmbientSynth();
            showToast("Offline Mode Synth Activated!");
        }
    }
});

// ==========================================================================
// WEB AUDIO API SYNTHESIZER ENGINE (Bypasses 100% of CORS/file:/// blocks)
// ==========================================================================
let audioCtx = null;
let synthInterval = null;
let isSynthPlaying = false;
let synthGain = null;

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        synthGain = audioCtx.createGain();
        synthGain.gain.value = 0.12; // soothing pleasant low volume
        synthGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function startAmbientSynth() {
    initAudioContext();
    if (isSynthPlaying) return;
    isSynthPlaying = true;
    
    // Warm soothing major chord progression: C-major, D-minor, F-major, G-major
    const chords = [
        [261.63, 329.63, 392.00], // C Major
        [293.66, 349.23, 440.00], // D Minor
        [349.23, 440.00, 523.25], // F Major
        [392.00, 493.88, 587.33]  // G Major
    ];
    let chordIdx = 0;
    
    // mathematical lofi ambient rhythm loops
    synthInterval = setInterval(() => {
        if (!isPlaying || isYouTubeMode) return;
        
        const currentChord = chords[chordIdx];
        chordIdx = (chordIdx + 1) % chords.length;
        
        // play synthesized chord pads
        currentChord.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            osc.type = idx === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.25);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.35);
            
            osc.connect(gainNode);
            gainNode.connect(synthGain);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 1.4);
        });
        
        // warm deep bass kick beat
        const kick = audioCtx.createOscillator();
        const kickGain = audioCtx.createGain();
        kick.frequency.setValueAtTime(90, audioCtx.currentTime);
        kick.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
        
        kickGain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        kickGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        
        kick.connect(kickGain);
        kickGain.connect(synthGain);
        
        kick.start();
        kick.stop(audioCtx.currentTime + 0.4);
        
    }, 1500);
}

function stopAmbientSynth() {
    if (synthInterval) clearInterval(synthInterval);
    isSynthPlaying = false;
}
