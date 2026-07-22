/* ============================================
   CodeAlpha Music Player - Premium JavaScript
   ============================================ */

(function () {
  'use strict';

  // ==========================================
  // SONG DATA
  // ==========================================
  const SONGS = [
    {
      id: 1,
      title: 'Midnight Dreams',
      artist: 'Luna Echo',
      album: 'Starlight Sessions',
      cover: '',
      duration: 234,
      audio: '',
      lyrics: 'In the midnight dreams we find\nA world beyond the stars\nWhere melodies play softly\nAnd heal our wounded hearts\n\nEvery note a gentle whisper\nEvery chord a guiding light\nThrough the darkness we keep moving\nToward the dawn so bright'
    },
    {
      id: 2,
      title: 'Neon Skyline',
      artist: 'Pulse Drive',
      album: 'Electric Nights',
      cover: '',
      duration: 198,
      audio: '',
      lyrics: 'Neon lights are calling\nThrough the city streets\nBass is slowly falling\nTo the urban beat\n\nWe are alive tonight\nRunning through the neon sky\nEvery moment burning bright\nNo looking back, we fly'
    },
    {
      id: 3,
      title: 'Ocean Waves',
      artist: 'Calm Horizons',
      album: 'Serenity',
      cover: '',
      duration: 312,
      audio: '',
      lyrics: 'Listen to the ocean waves\nThey carry all our cares away\nThe rhythm of the sea\nSets our spirits free\n\nSalt upon the breeze\nSand between our toes\nIn this moment of peace\nEvery worry goes'
    },
    {
      id: 4,
      title: 'Summer Breeze',
      artist: 'Solar Flare',
      album: 'Golden Hour',
      cover: '',
      duration: 256,
      audio: '',
      lyrics: 'Feel the summer breeze\nDancing through the trees\nGolden light is pouring down\nOn this sleepy town\n\nWarmth upon our skin\nLet the day begin\nNothing else matters now\nJust the here and how'
    },
    {
      id: 5,
      title: 'City Lights',
      artist: 'Urban Pulse',
      album: 'Metropolitan',
      cover: '',
      duration: 221,
      audio: '',
      lyrics: 'City lights are shining\nDown on avenue streets\nEvery car a river\nOf electric beats\n\nWe walk through the evening\nWith the world at our feet\nIn this concrete jungle\nWhere the dreams compete'
    },
    {
      id: 6,
      title: 'Starlight Serenade',
      artist: 'Luna Echo',
      album: 'Starlight Sessions',
      cover: '',
      duration: 278,
      audio: '',
      lyrics: 'Underneath the starlight\nWe sing our serenade\nMelodies of silver\nIn the evening shade\n\nEvery constellation\nHolds a story told\nOf the ancient music\nThat will never grow old'
    },
    {
      id: 7,
      title: 'Digital Rain',
      artist: 'Cyber Wave',
      album: 'Synthwave Dreams',
      cover: '',
      duration: 203,
      audio: '',
      lyrics: 'Digital rain is falling\nOn a neon-lit scene\nSynthesizers calling\nThrough a digital dream\n\nPixels in motion\nLike stars in the night\nIn this cyber ocean\nEverything feels right'
    },
    {
      id: 8,
      title: 'Mountain High',
      artist: 'Peak Performers',
      album: 'Elevate',
      cover: '',
      duration: 289,
      audio: '',
      lyrics: 'Climbing to the mountain high\nWhere the eagles fly\nAbove the clouds so free\nThis is where we want to be\n\nEvery step a victory\nEvery breath of air\nFills our souls with glory\nBeyond all compare'
    },
    {
      id: 9,
      title: 'Rainy Day Jazz',
      artist: 'Smooth Currents',
      album: 'Coffee Shop Sessions',
      cover: '',
      duration: 345,
      audio: '',
      lyrics: 'Raindrops on the window\nJazz notes in the air\nSitting in this corner\nWithout a single care\n\nSaxophone is playing\nSoft and slow and sweet\nMaking every moment\nAbsolutely complete'
    },
    {
      id: 10,
      title: 'Infinite Loop',
      artist: 'Binary Sunset',
      album: 'Code & Melody',
      cover: '',
      duration: 267,
      audio: '',
      lyrics: 'In an infinite loop\nWe keep searching for the truth\nPixels and passion\nMaking up our youth\n\nEvery line of code\nWrites a brand new song\nIn this digital age\nWhere we all belong'
    },
    {
      id: 11,
      title: 'Velvet Horizon',
      artist: 'Dreamscape',
      album: 'Wanderlust',
      cover: '',
      duration: 302,
      audio: '',
      lyrics: 'On the velvet horizon\nWhere the sun meets the sea\nWe find our destination\nIn perfect harmony\n\nColors of the sunset\nPaint the sky above\nA masterpiece of nature\nThat we dream of'
    },
    {
      id: 12,
      title: 'Thunder Beats',
      artist: 'Storm Chaser',
      album: 'Electric Storm',
      cover: '',
      duration: 187,
      audio: '',
      lyrics: 'Thunder beats are rolling\nAcross the heavy sky\nLightning in the darkness\nLike a battle cry\n\nFeel the bass so heavy\nShaking through the ground\nIn this sonic tempest\nLost and never found'
    }
  ];

  // ==========================================
  // STATE
  // ==========================================
  const state = {
    songs: [...SONGS],
    currentIndex: 0,
    isPlaying: false,
    isShuffled: false,
    repeatMode: 'none', // none, all, one
    volume: 0.7,
    isMuted: false,
    favorites: [],
    recentSongs: [],
    queue: [],
    currentView: 'home',
    currentSort: 'default',
    sleepTimer: null,
    sleepTimerMinutes: 0,
    playbackSpeed: 1,
    audioContext: null,
    analyser: null,
    sourceNode: null
  };

  // ==========================================
  // DOM REFERENCES
  // ==========================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const audio = $('#audio-player');
  const loadingScreen = $('#loading-screen');

  // Player elements
  const playBtn = $('#play-btn');
  const prevBtn = $('#prev-btn');
  const nextBtn = $('#next-btn');
  const shuffleBtn = $('#shuffle-btn');
  const repeatBtn = $('#repeat-btn');
  const repeatBadge = $('#repeat-badge');
  const playerSongTitle = $('#player-song-title');
  const playerSongArtist = $('#player-song-artist');
  const coverImg = $('#cover-img');
  const coverRotation = $('#cover-rotation');
  const timeCurrent = $('#time-current');
  const timeTotal = $('#time-total');
  const progressFill = $('#progress-fill');
  const progressBuffered = $('#progress-buffered');
  const progressContainer = $('#progress-bar-container');
  const volumeBtn = $('#volume-btn');
  const volumeFill = $('#volume-fill');
  const volumeSliderContainer = $('#volume-slider-container');
  const speedBtn = $('#speed-btn');
  const playerFavBtn = $('#player-fav-btn');

  // Mobile player elements
  const mobilePlayer = $('#mobile-player');
  const mobilePlayBtn = $('#mobile-play-btn');
  const mobilePrevBtn = $('#mobile-prev-btn');
  const mobileNextBtn = $('#mobile-next-btn');
  const mobileShuffleBtn = $('#mobile-shuffle-btn');
  const mobileRepeatBtn = $('#mobile-repeat-btn');
  const mobileSongTitle = $('#mobile-song-title');
  const mobileSongArtist = $('#mobile-song-artist');
  const mobileCoverImg = $('#mobile-cover-img');
  const mobileProgressFill = $('#mobile-progress-fill');
  const mobileProgressBuffered = $('#mobile-progress-buffered');
  const mobileProgressBar = $('#mobile-progress-bar');
  const mobileTimeCurrent = $('#mobile-time-current');
  const mobileTimeTotal = $('#mobile-time-total');
  const mobileVolumeFill = $('#mobile-volume-fill');
  const mobileVolumeSlider = $('#mobile-volume-slider');
  const mobileFavBtn = $('#mobile-fav-btn');
  const mobileEqualizer = $('#mobile-equalizer');
  const mobilePlayerClose = $('#mobile-player-close');

  // Search
  const searchInput = $('#search-input');
  const searchClear = $('#search-clear');
  const searchInputLarge = $('#search-input-large');
  const searchResults = $('#search-results');

  // Theme
  const themeToggle = $('#theme-toggle');
  const iconSun = $('.icon-sun');
  const iconMoon = $('.icon-moon');

  // Views
  const viewsContainer = $('#views-container');
  const navLinks = $$('.nav-link');

  // Sidebar
  const sidebar = $('#sidebar');
  const mobileMenuBtn = $('#mobile-menu-btn');
  const sidebarToggle = $('#sidebar-toggle');

  // Tables
  const songsTable = $('#songs-table');
  const favoritesTable = $('#favorites-table');
  const favoritesEmpty = $('#favorites-empty');
  const favoritesCount = $('#favorites-count');
  const recentTable = $('#recent-table');
  const recentEmpty = $('#recent-empty');
  const recentCount = $('#recent-count');
  const queueTable = $('#queue-table');
  const queueEmpty = $('#queue-empty');
  const recentCards = $('#recent-cards');
  const featuredCards = $('#featured-cards');

  // Modals
  const shortcutsModal = $('#shortcuts-modal');
  const shortcutsBtn = $('#shortcuts-btn');
  const sleepTimerModal = $('#sleep-timer-modal');
  const sleepTimerBtn = $('#sleep-timer-btn');
  const sleepTimerStatus = $('#sleep-timer-status');

  // Lyrics
  const lyricsBtn = $('#lyrics-btn');
  const lyricsPanel = $('.lyrics-panel');
  const lyricsClose = $('.lyrics-close');
  const lyricsContent = $('.lyrics-content');

  // Queue
  const queueBtn = $('#queue-btn');

  // ==========================================
  // INITIALIZATION
  // ==========================================
  function init() {
    loadPreferences();
    setupAudio();
    renderSongsTable();
    renderCards();
    renderFavorites();
    renderRecent();
    renderQueue();
    setupEventListeners();
    updateGreeting();
    updateVolumeUI();

    // Hide loading screen
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 1200);

    // Load first song (paused)
    loadSong(0, false);
  }

  // ==========================================
  // PREFERENCES
  // ==========================================
  function loadPreferences() {
    try {
      const saved = localStorage.getItem('codealpha-music-prefs');
      if (saved) {
        const prefs = JSON.parse(saved);
        state.volume = prefs.volume ?? 0.7;
        state.isMuted = prefs.isMuted ?? false;
        state.isShuffled = prefs.isShuffled ?? false;
        state.repeatMode = prefs.repeatMode ?? 'none';
        state.favorites = prefs.favorites ?? [];
        state.recentSongs = prefs.recentSongs ?? [];
        state.playbackSpeed = prefs.playbackSpeed ?? 1;
        document.documentElement.setAttribute('data-theme', prefs.theme || 'dark');
        updateThemeIcons();
      }
    } catch (e) {
      console.warn('Failed to load preferences:', e);
    }
  }

  function savePreferences() {
    try {
      localStorage.setItem('codealpha-music-prefs', JSON.stringify({
        volume: state.volume,
        isMuted: state.isMuted,
        isShuffled: state.isShuffled,
        repeatMode: state.repeatMode,
        favorites: state.favorites,
        recentSongs: state.recentSongs,
        playbackSpeed: state.playbackSpeed,
        theme: document.documentElement.getAttribute('data-theme')
      }));
    } catch (e) {
      console.warn('Failed to save preferences:', e);
    }
  }

  // ==========================================
  // AUDIO SETUP
  // ==========================================
  function setupAudio() {
    audio.volume = state.volume;
    audio.muted = state.isMuted;
    audio.playbackRate = state.playbackSpeed;

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleSongEnd);
    audio.addEventListener('loadedmetadata', handleMetadataLoaded);
    audio.addEventListener('progress', updateBuffered);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
  }

  // ==========================================
  // SONG LOADING & PLAYBACK
  // ==========================================
  function loadSong(index, autoplay = true) {
    if (index < 0 || index >= state.songs.length) return;
    state.currentIndex = index;
    const song = state.songs[index];

    // Update song info
    playerSongTitle.textContent = song.title;
    playerSongArtist.textContent = `${song.artist} — ${song.album}`;
    mobileSongTitle.textContent = song.title;
    mobileSongArtist.textContent = `${song.artist} — ${song.album}`;

    // Update cover
    updateCoverArt(song);

    // Update favorite buttons
    updateFavButtons();

    // Update document title
    document.title = `${song.title} - ${song.artist} | CodeAlpha Music Player`;

    // Load audio if source exists
    if (song.audio) {
      audio.src = song.audio;
      if (autoplay) {
        audio.play().catch(() => {});
      }
    } else {
      audio.removeAttribute('src');
      audio.load();
      // Simulate playback for demo
      if (autoplay) {
        simulatePlayback();
      }
    }

    // Highlight active song in table
    updateActiveSongHighlight();

    // Scroll active song into view
    scrollToActiveSong();
  }

  function updateCoverArt(song) {
    const coverHTML = song.cover
      ? `<img src="${song.cover}" alt="${song.title} cover" loading="lazy">`
      : `<div class="cover-placeholder">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
             <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
           </svg>
         </div>`;

    coverImg.innerHTML = coverHTML;

    const mobileCoverHTML = song.cover
      ? `<img src="${song.cover}" alt="${song.title} cover" loading="lazy">`
      : `<div class="cover-placeholder">
           <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
             <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
           </svg>
         </div>`;

    mobileCoverImg.innerHTML = mobileCoverHTML;
  }

  function playSong() {
    if (!audio.src) {
      // Simulate playback for demo songs
      simulatePlayback();
      return;
    }
    audio.play().catch(() => {});
  }

  function pauseSong() {
    audio.pause();
    state.isPlaying = false;
    updatePlayButton();
    coverRotation.classList.remove('spinning');
    mobileEqualizer.classList.remove('active');
  }

  function simulatePlayback() {
    state.isPlaying = true;
    updatePlayButton();
    coverRotation.classList.add('spinning');
    mobileEqualizer.classList.add('active');

    const song = state.songs[state.currentIndex];
    let currentTime = 0;

    if (state._simInterval) clearInterval(state._simInterval);

    // Simulate time progression
    state._simInterval = setInterval(() => {
      if (!state.isPlaying) return;
      currentTime += 0.25 * state.playbackSpeed;
      if (currentTime >= song.duration) {
        handleSongEnd();
        return;
      }
      const progress = currentTime / song.duration;
      timeCurrent.textContent = formatTime(currentTime);
      mobileTimeCurrent.textContent = formatTime(currentTime);
      progressFill.style.width = `${progress * 100}%`;
      mobileProgressFill.style.width = `${progress * 100}%`;
      state._simulatedTime = currentTime;
    }, 250);

    // Update duration display
    timeTotal.textContent = formatTime(song.duration);
    mobileTimeTotal.textContent = formatTime(song.duration);
    state._simulatedTime = 0;
  }

  function stopSimulation() {
    if (state._simInterval) {
      clearInterval(state._simInterval);
      state._simInterval = null;
    }
  }

  function handleSongEnd() {
    stopSimulation();
    if (state.repeatMode === 'one') {
      loadSong(state.currentIndex, true);
    } else {
      nextSong();
    }
  }

  function handleMetadataLoaded() {
    timeTotal.textContent = formatTime(audio.duration);
    mobileTimeTotal.textContent = formatTime(audio.duration);
  }

  function onPlay() {
    state.isPlaying = true;
    updatePlayButton();
    coverRotation.classList.add('spinning');
    mobileEqualizer.classList.add('active');
    addRecentSong(state.songs[state.currentIndex].id);
  }

  function onPause() {
    state.isPlaying = false;
    updatePlayButton();
    coverRotation.classList.remove('spinning');
    mobileEqualizer.classList.remove('active');
  }

  function nextSong() {
    stopSimulation();
    let nextIndex;
    if (state.isShuffled) {
      nextIndex = Math.floor(Math.random() * state.songs.length);
    } else {
      nextIndex = (state.currentIndex + 1) % state.songs.length;
    }
    loadSong(nextIndex, state.isPlaying || audio.src);
  }

  function previousSong() {
    stopSimulation();
    let prevIndex;
    if (state.isShuffled) {
      prevIndex = Math.floor(Math.random() * state.songs.length);
    } else {
      prevIndex = (state.currentIndex - 1 + state.songs.length) % state.songs.length;
    }
    loadSong(prevIndex, state.isPlaying || audio.src);
  }

  // ==========================================
  // PROGRESS BAR
  // ==========================================
  function updateProgress() {
    if (!audio.duration) return;
    const progress = audio.currentTime / audio.duration;
    timeCurrent.textContent = formatTime(audio.currentTime);
    mobileTimeCurrent.textContent = formatTime(audio.currentTime);
    progressFill.style.width = `${progress * 100}%`;
    mobileProgressFill.style.width = `${progress * 100}%`;
    progressContainer.setAttribute('aria-valuenow', Math.round(progress * 100));
  }

  function setProgress(e, container) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));

    if (audio.src && audio.duration) {
      audio.currentTime = percentage * audio.duration;
    } else {
      // Simulated seek
      const song = state.songs[state.currentIndex];
      const newTime = percentage * song.duration;
      state._simulatedTime = newTime;
      timeCurrent.textContent = formatTime(newTime);
      mobileTimeCurrent.textContent = formatTime(newTime);
      progressFill.style.width = `${percentage * 100}%`;
      mobileProgressFill.style.width = `${percentage * 100}%`;
    }
  }

  function updateBuffered() {
    if (audio.buffered.length > 0 && audio.duration) {
      const buffered = (audio.buffered.end(audio.buffered.length - 1) / audio.duration) * 100;
      progressBuffered.style.width = `${buffered}%`;
      mobileProgressBuffered.style.width = `${buffered}%`;
    }
  }

  // ==========================================
  // VOLUME
  // ==========================================
  function changeVolume(value) {
    state.volume = Math.max(0, Math.min(1, value));
    audio.volume = state.volume;
    state.isMuted = state.volume === 0;
    audio.muted = state.isMuted;
    updateVolumeUI();
    savePreferences();
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    audio.muted = state.isMuted;
    updateVolumeUI();
    savePreferences();
    showToast(state.isMuted ? 'Muted' : 'Unmuted', 'info');
  }

  function updateVolumeUI() {
    const vol = state.isMuted ? 0 : state.volume;
    const pct = vol * 100;
    volumeFill.style.width = `${pct}%`;
    mobileVolumeFill.style.width = `${pct}%`;

    // Update volume icon
    const iconVolume = volumeBtn.querySelector('.icon-volume');
    const iconMuted = volumeBtn.querySelector('.icon-muted');
    if (state.isMuted || state.volume === 0) {
      iconVolume.style.display = 'none';
      iconMuted.style.display = 'block';
    } else {
      iconVolume.style.display = 'block';
      iconMuted.style.display = 'none';
    }
  }

  // ==========================================
  // SHUFFLE & REPEAT
  // ==========================================
  function toggleShuffle() {
    state.isShuffled = !state.isShuffled;
    shuffleBtn.classList.toggle('active', state.isShuffled);
    mobileShuffleBtn.classList.toggle('active', state.isShuffled);
    showToast(state.isShuffled ? 'Shuffle On' : 'Shuffle Off', 'info');
    savePreferences();
  }

  function toggleRepeat() {
    const modes = ['none', 'all', 'one'];
    const currentIdx = modes.indexOf(state.repeatMode);
    state.repeatMode = modes[(currentIdx + 1) % modes.length];

    repeatBtn.classList.toggle('active', state.repeatMode !== 'none');
    mobileRepeatBtn.classList.toggle('active', state.repeatMode !== 'none');

    if (state.repeatMode === 'one') {
      repeatBadge.style.display = 'block';
    } else {
      repeatBadge.style.display = 'none';
    }

    const labels = { none: 'Repeat Off', all: 'Repeat All', one: 'Repeat One' };
    showToast(labels[state.repeatMode], 'info');
    savePreferences();
  }

  // ==========================================
  // FAVORITES
  // ==========================================
  function toggleFavorite(songId) {
    const idx = state.favorites.indexOf(songId);
    if (idx === -1) {
      state.favorites.push(songId);
      showToast('Added to favorites', 'success');
    } else {
      state.favorites.splice(idx, 1);
      showToast('Removed from favorites', 'info');
    }
    updateFavButtons();
    renderFavorites();
    renderSongsTable();
    savePreferences();
  }

  function isFavorite(songId) {
    return state.favorites.includes(songId);
  }

  function updateFavButtons() {
    const song = state.songs[state.currentIndex];
    if (!song) return;
    const fav = isFavorite(song.id);

    [playerFavBtn, mobileFavBtn].forEach(btn => {
      if (btn) btn.classList.toggle('favorited', fav);
    });
  }

  // ==========================================
  // RECENTLY PLAYED
  // ==========================================
  function addRecentSong(songId) {
    state.recentSongs = state.recentSongs.filter(id => id !== songId);
    state.recentSongs.unshift(songId);
    if (state.recentSongs.length > 50) state.recentSongs = state.recentSongs.slice(0, 50);
    renderRecent();
    savePreferences();
  }

  // ==========================================
  // PLAYLIST / QUEUE
  // ==========================================
  function addToQueue(songId) {
    state.queue.push(songId);
    renderQueue();
    showToast('Added to queue', 'success');
  }

  function removeFromQueue(index) {
    state.queue.splice(index, 1);
    renderQueue();
  }

  // ==========================================
  // SEARCH
  // ==========================================
  function searchSongs(query) {
    if (!query || !query.trim()) {
      renderSongsTable();
      searchResults.innerHTML = '';
      return [];
    }
    const q = query.toLowerCase();
    return state.songs.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.album.toLowerCase().includes(q)
    );
  }

  function renderSearchResults(results) {
    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <p>No results found</p>
          <span>Try a different search term</span>
        </div>`;
      return;
    }
    searchResults.innerHTML = results.map((song, i) => `
      <div class="song-row" role="listitem" tabindex="0" data-song-id="${song.id}">
        <div class="song-number"><span class="num">${i + 1}</span><div class="eq-icon"><span></span><span></span><span></span></div></div>
        <div class="song-cover-sm">
          ${song.cover ? `<img src="${song.cover}" alt="${song.title}" loading="lazy">` :
            `<div class="song-cover-sm-placeholder"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></div>`}
        </div>
        <div class="song-info">
          <div class="song-title">${highlightMatch(song.title, query || '')}</div>
          <div class="song-artist">${highlightMatch(song.artist, query || '')}</div>
        </div>
        <div class="song-album">${song.album}</div>
        <div class="song-duration">${formatTime(song.duration)}</div>
        <div class="song-actions">
          <button class="song-fav-btn ${isFavorite(song.id) ? 'favorited' : ''}" aria-label="Favorite" data-fav-id="${song.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </button>
        </div>
      </div>`).join('');

    // Attach click events
    searchResults.querySelectorAll('.song-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.song-fav-btn')) return;
        const songId = parseInt(row.dataset.songId);
        const idx = state.songs.findIndex(s => s.id === songId);
        if (idx !== -1) loadSong(idx, true);
      });
    });

    searchResults.querySelectorAll('.song-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(parseInt(btn.dataset.favId));
      });
    });
  }

  let query = '';
  function highlightMatch(text, q) {
    if (!q) return text;
    const regex = new RegExp(`(${escapeRegex(q)})`, 'gi');
    return text.replace(regex, '<mark style="background:var(--primary-glow);color:var(--text-primary);border-radius:2px;padding:0 1px;">$1</mark>');
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ==========================================
  // THEME
  // ==========================================
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    updateThemeIcons();
    savePreferences();
    showToast(`Switched to ${next} mode`, 'info');
  }

  function updateThemeIcons() {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
      iconSun.style.display = 'block';
      iconMoon.style.display = 'none';
    } else {
      iconSun.style.display = 'none';
      iconMoon.style.display = 'block';
    }
  }

  // ==========================================
  // GREETING
  // ==========================================
  function updateGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = 'Good Morning';
    else if (hour < 18) greeting = 'Good Afternoon';
    else greeting = 'Good Evening';
    const h1 = $('#view-home .view-header h1');
    if (h1) h1.textContent = greeting;
  }

  // ==========================================
  // RENDERING
  // ==========================================
  function renderSongsTable(songsOverride) {
    const songs = songsOverride || getSortedSongs();
    if (!songsTable) return;
    songsTable.innerHTML = songs.map((song, i) => createSongRow(song, i + 1)).join('');
    attachSongRowEvents(songsTable);
    updateActiveSongHighlight();
  }

  function getSortedSongs() {
    const songs = [...state.songs];
    switch (state.currentSort) {
      case 'title': songs.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'artist': songs.sort((a, b) => a.artist.localeCompare(b.artist)); break;
      case 'duration': songs.sort((a, b) => a.duration - b.duration); break;
    }
    return songs;
  }

  function createSongRow(song, number) {
    return `
      <div class="song-row" role="listitem" tabindex="0" data-song-id="${song.id}">
        <div class="song-number">
          <span class="num">${number}</span>
          <div class="eq-icon"><span></span><span></span><span></span></div>
        </div>
        <div class="song-cover-sm">
          ${song.cover ? `<img src="${song.cover}" alt="${song.title}" loading="lazy">` :
            `<div class="song-cover-sm-placeholder"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></div>`}
        </div>
        <div class="song-info">
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist}</div>
        </div>
        <div class="song-album">${song.album}</div>
        <div class="song-duration">${formatTime(song.duration)}</div>
        <div class="song-actions">
          <button class="song-fav-btn ${isFavorite(song.id) ? 'favorited' : ''}" aria-label="Favorite" data-fav-id="${song.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </button>
          <button class="song-delete-btn" aria-label="Delete" data-delete-id="${song.id}" title="Remove">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>`;
  }

  function attachSongRowEvents(container) {
    container.querySelectorAll('.song-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.song-fav-btn') || e.target.closest('.song-delete-btn')) return;
        const songId = parseInt(row.dataset.songId);
        const idx = state.songs.findIndex(s => s.id === songId);
        if (idx !== -1) {
          stopSimulation();
          loadSong(idx, true);
          addRecentSong(songId);
        }
      });

      row.addEventListener('dblclick', (e) => {
        if (e.target.closest('.song-fav-btn') || e.target.closest('.song-delete-btn')) return;
        const songId = parseInt(row.dataset.songId);
        const idx = state.songs.findIndex(s => s.id === songId);
        if (idx !== -1) {
          stopSimulation();
          loadSong(idx, true);
          addRecentSong(songId);
        }
      });
    });

    container.querySelectorAll('.song-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(parseInt(btn.dataset.favId));
      });
    });

    container.querySelectorAll('.song-delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const songId = parseInt(btn.dataset.deleteId);
        removeSong(songId);
      });
    });
  }

  function removeSong(songId) {
    const idx = state.songs.findIndex(s => s.id === songId);
    if (idx === -1) return;
    const song = state.songs[idx];
    state.songs.splice(idx, 1);
    state.favorites = state.favorites.filter(id => id !== songId);
    state.recentSongs = state.recentSongs.filter(id => id !== songId);
    state.queue = state.queue.filter(id => id !== songId);

    if (state.currentIndex >= state.songs.length) {
      state.currentIndex = Math.max(0, state.songs.length - 1);
    }

    renderSongsTable();
    renderFavorites();
    renderRecent();
    renderQueue();
    renderCards();
    savePreferences();
    showToast(`Removed "${song.title}"`, 'info');
  }

  function renderFavorites() {
    const favSongs = state.songs.filter(s => state.favorites.includes(s.id));
    if (favoritesTable) {
      favoritesTable.innerHTML = favSongs.length
        ? favSongs.map((s, i) => createSongRow(s, i + 1)).join('')
        : '';
      attachSongRowEvents(favoritesTable);
    }
    if (favoritesEmpty) favoritesEmpty.style.display = favSongs.length ? 'none' : 'flex';
    if (favoritesCount) favoritesCount.textContent = `${favSongs.length} songs`;
  }

  function renderRecent() {
    const recentSongs = state.recentSongs
      .map(id => state.songs.find(s => s.id === id))
      .filter(Boolean);
    if (recentTable) {
      recentTable.innerHTML = recentSongs.length
        ? recentSongs.map((s, i) => createSongRow(s, i + 1)).join('')
        : '';
      attachSongRowEvents(recentTable);
    }
    if (recentEmpty) recentEmpty.style.display = recentSongs.length ? 'none' : 'flex';
    if (recentCount) recentCount.textContent = `${recentSongs.length} songs`;

    // Render recent cards on home
    if (recentCards) {
      const topRecent = recentSongs.slice(0, 6);
      recentCards.innerHTML = topRecent.length
        ? topRecent.map(s => createCard(s)).join('')
        : '<p style="color:var(--text-muted);font-size:14px;">No recently played songs yet</p>';
      attachCardEvents(recentCards);
    }
  }

  function renderQueue() {
    const queueSongs = state.queue.map(id => state.songs.find(s => s.id === id)).filter(Boolean);
    if (queueTable) {
      queueTable.innerHTML = queueSongs.length
        ? queueSongs.map((s, i) => createSongRow(s, i + 1)).join('')
        : '';
      attachSongRowEvents(queueTable);
    }
    if (queueEmpty) queueEmpty.style.display = queueSongs.length ? 'none' : 'flex';
  }

  function renderCards() {
    if (featuredCards) {
      const featured = [...state.songs].sort(() => Math.random() - 0.5).slice(0, 6);
      featuredCards.innerHTML = featured.map(s => createCard(s)).join('');
      attachCardEvents(featuredCards);
    }
  }

  function createCard(song) {
    return `
      <div class="card" data-song-id="${song.id}" tabindex="0">
        <div class="card-cover">
          ${song.cover ? `<img class="card-cover-img" src="${song.cover}" alt="${song.title}" loading="lazy">` :
            `<div class="card-cover-placeholder"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></div>`}
          <button class="card-play-btn" aria-label="Play ${song.title}" data-play-id="${song.id}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="card-title">${song.title}</div>
        <div class="card-subtitle">${song.artist}</div>
      </div>`;
  }

  function attachCardEvents(container) {
    container.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-play-btn')) return;
        const songId = parseInt(card.dataset.songId);
        const idx = state.songs.findIndex(s => s.id === songId);
        if (idx !== -1) {
          stopSimulation();
          loadSong(idx, true);
          addRecentSong(songId);
        }
      });
    });

    container.querySelectorAll('.card-play-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const songId = parseInt(btn.dataset.playId);
        const idx = state.songs.findIndex(s => s.id === songId);
        if (idx !== -1) {
          stopSimulation();
          loadSong(idx, true);
          addRecentSong(songId);
        }
      });
    });
  }

  function updateActiveSongHighlight() {
    const currentSong = state.songs[state.currentIndex];
    if (!currentSong) return;

    $$('.song-row').forEach(row => {
      const isActive = parseInt(row.dataset.songId) === currentSong.id;
      row.classList.toggle('playing', isActive);
    });
  }

  function scrollToActiveSong() {
    setTimeout(() => {
      const active = document.querySelector('.song-row.playing');
      if (active) {
        active.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);
  }

  // ==========================================
  // UI UPDATES
  // ==========================================
  function updatePlayButton() {
    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');
    const mobileIconPlay = mobilePlayBtn.querySelector('.icon-play');
    const mobileIconPause = mobilePlayBtn.querySelector('.icon-pause');

    if (state.isPlaying) {
      iconPlay.style.display = 'none';
      iconPause.style.display = 'block';
      mobileIconPlay.style.display = 'none';
      mobileIconPause.style.display = 'block';
      playBtn.setAttribute('aria-label', 'Pause');
      mobilePlayBtn.setAttribute('aria-label', 'Pause');
    } else {
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
      mobileIconPlay.style.display = 'block';
      mobileIconPause.style.display = 'none';
      playBtn.setAttribute('aria-label', 'Play');
      mobilePlayBtn.setAttribute('aria-label', 'Play');
    }
  }

  // ==========================================
  // VIEW SWITCHING
  // ==========================================
  function switchView(viewName) {
    state.currentView = viewName;
    $$('.view').forEach(v => v.classList.remove('active'));
    const target = $(`#view-${viewName}`);
    if (target) target.classList.add('active');

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.view === viewName);
      if (link.dataset.view === viewName) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    // Re-render favorites/recent if switching to them
    if (viewName === 'favorites') renderFavorites();
    if (viewName === 'recent') renderRecent();
    if (viewName === 'queue') renderQueue();
  }

  // ==========================================
  // SLEEP TIMER
  // ==========================================
  function startSleepTimer(minutes) {
    clearSleepTimer();
    if (minutes === 0) {
      state.sleepTimerMinutes = 0;
      sleepTimerStatus.textContent = '';
      showToast('Sleep timer off', 'info');
      savePreferences();
      return;
    }
    state.sleepTimerMinutes = minutes;
    state.sleepTimer = setTimeout(() => {
      pauseSong();
      showToast('Sleep timer: Pausing playback', 'info');
      state.sleepTimerMinutes = 0;
      sleepTimerStatus.textContent = '';
      savePreferences();
    }, minutes * 60 * 1000);

    sleepTimerStatus.textContent = `Pausing in ${minutes} minutes`;
    showToast(`Sleep timer: ${minutes} minutes`, 'success');
    savePreferences();
  }

  function clearSleepTimer() {
    if (state.sleepTimer) {
      clearTimeout(state.sleepTimer);
      state.sleepTimer = null;
    }
  }

  // ==========================================
  // PLAYBACK SPEED
  // ==========================================
  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  function cycleSpeed() {
    const idx = SPEEDS.indexOf(state.playbackSpeed);
    state.playbackSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
    audio.playbackRate = state.playbackSpeed;
    speedBtn.textContent = `${state.playbackSpeed}x`;
    showToast(`Speed: ${state.playbackSpeed}x`, 'info');
    savePreferences();
  }

  // ==========================================
  // LYRICS
  // ==========================================
  function toggleLyrics() {
    const song = state.songs[state.currentIndex];
    if (lyricsPanel.classList.contains('active')) {
      lyricsPanel.classList.remove('active');
    } else {
      if (song && song.lyrics) {
        lyricsContent.innerHTML = song.lyrics.split('\n').map(line =>
          line.trim() === '' ? '<br>' : `<p>${line}</p>`
        ).join('');
      } else {
        lyricsContent.innerHTML = '<p class="lyrics-placeholder">No lyrics available for this track.</p>';
      }
      lyricsPanel.classList.add('active');
    }
  }

  // ==========================================
  // TOAST NOTIFICATIONS
  // ==========================================
  function showToast(message, type = 'info') {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const iconPaths = {
      success: '<path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" fill="none" stroke-width="2"/><polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" fill="none" stroke-width="2"/>',
      error: '<circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/><line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>',
      info: '<circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" stroke-width="2"/><line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" stroke-width="2"/><line x1="12" y1="8" x2="12.01" y2="8" stroke="currentColor" stroke-width="2"/>'
    };

    toast.innerHTML = `
      <svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24">${iconPaths[type] || iconPaths.info}</svg>
      <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ==========================================
  // UTILITIES
  // ==========================================
  function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function createSidebarOverlay() {
    let overlay = $('.sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  // ==========================================
  // EVENT LISTENERS
  // ==========================================
  function setupEventListeners() {
    // Play/Pause
    playBtn.addEventListener('click', () => {
      if (state.isPlaying) pauseSong();
      else {
        stopSimulation();
        loadSong(state.currentIndex, true);
      }
    });
    mobilePlayBtn.addEventListener('click', () => {
      if (state.isPlaying) pauseSong();
      else {
        stopSimulation();
        loadSong(state.currentIndex, true);
      }
    });

    // Next/Prev
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', previousSong);
    mobileNextBtn.addEventListener('click', nextSong);
    mobilePrevBtn.addEventListener('click', previousSong);

    // Shuffle/Repeat
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    mobileShuffleBtn.addEventListener('click', toggleShuffle);
    mobileRepeatBtn.addEventListener('click', toggleRepeat);

    // Progress bar - click
    progressContainer.addEventListener('click', (e) => setProgress(e, progressContainer));
    mobileProgressBar.addEventListener('click', (e) => setProgress(e, mobileProgressBar));

    // Progress bar - drag
    setupDrag(progressContainer, (e) => setProgress(e, progressContainer));
    setupDrag(mobileProgressBar, (e) => setProgress(e, mobileProgressBar));

    // Volume
    volumeBtn.addEventListener('click', toggleMute);
    volumeSliderContainer.addEventListener('click', (e) => {
      const rect = volumeSliderContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      changeVolume(x / rect.width);
    });
    setupDrag(volumeSliderContainer, (e) => {
      const rect = volumeSliderContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      changeVolume(x / rect.width);
    });

    // Mobile volume
    mobileVolumeSlider.addEventListener('click', (e) => {
      const rect = mobileVolumeSlider.getBoundingClientRect();
      const x = e.clientX - rect.left;
      changeVolume(x / rect.width);
    });
    setupDrag(mobileVolumeSlider, (e) => {
      const rect = mobileVolumeSlider.getBoundingClientRect();
      const x = e.clientX - rect.left;
      changeVolume(x / rect.width);
    });

    // Speed
    speedBtn.addEventListener('click', cycleSpeed);

    // Favorite
    playerFavBtn.addEventListener('click', () => {
      if (state.songs[state.currentIndex]) {
        toggleFavorite(state.songs[state.currentIndex].id);
      }
    });
    mobileFavBtn.addEventListener('click', () => {
      if (state.songs[state.currentIndex]) {
        toggleFavorite(state.songs[state.currentIndex].id);
      }
    });

    // Theme
    themeToggle.addEventListener('click', toggleTheme);

    // Navigation
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(link.dataset.view);
        closeSidebar();
      });
    });

    // Sidebar text buttons
    $$('.btn-text[data-view]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Search
    searchInput.addEventListener('input', handleSearch);
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.style.display = 'none';
      renderSongsTable();
    });

    if (searchInputLarge) {
      searchInputLarge.addEventListener('input', (e) => {
        const results = searchSongs(e.target.value);
        renderSearchResults(results);
      });
    }

    // Sort controls
    $$('.btn-chip[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.btn-chip[data-sort]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentSort = btn.dataset.sort;
        renderSongsTable();
      });
    });

    // Sidebar mobile
    mobileMenuBtn.addEventListener('click', openSidebar);
    sidebarToggle.addEventListener('click', closeSidebar);
    createSidebarOverlay().addEventListener('click', closeSidebar);

    // Mobile player
    coverImg.addEventListener('click', openMobilePlayer);
    mobilePlayerClose.addEventListener('click', closeMobilePlayer);

    // Shortcuts modal
    shortcutsBtn.addEventListener('click', () => shortcutsModal.classList.add('active'));
    $$('#shortcuts-modal .modal-close').forEach(btn => {
      btn.addEventListener('click', () => shortcutsModal.classList.remove('active'));
    });

    // Sleep timer
    sleepTimerBtn.addEventListener('click', () => sleepTimerModal.classList.add('active'));
    $$('#sleep-timer-modal .modal-close').forEach(btn => {
      btn.addEventListener('click', () => sleepTimerModal.classList.remove('active'));
    });
    $$('.timer-option').forEach(btn => {
      btn.addEventListener('click', () => {
        startSleepTimer(parseInt(btn.dataset.minutes));
        sleepTimerModal.classList.remove('active');
      });
    });

    // Lyrics
    lyricsBtn.addEventListener('click', toggleLyrics);
    lyricsClose.addEventListener('click', () => lyricsPanel.classList.remove('active'));

    // Queue
    queueBtn.addEventListener('click', () => switchView('queue'));

    // Close modals on overlay click
    $$('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', keyboardControls);

    // Prevent body scroll when player is open on mobile
    document.addEventListener('touchmove', (e) => {
      if (mobilePlayer.classList.contains('active')) {
        e.preventDefault();
      }
    }, { passive: false });
  }

  function setupDrag(element, callback) {
    let isDragging = false;

    const onStart = (e) => {
      isDragging = true;
      e.preventDefault();
      callback(e);
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const rect = element.getBoundingClientRect();
      const fakeEvent = { clientX };
      callback(fakeEvent);
    };

    const onEnd = () => {
      isDragging = false;
    };

    element.addEventListener('mousedown', onStart);
    element.addEventListener('touchstart', onStart, { passive: false });
    document.addEventListener('mousemove', onMove);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchend', onEnd);
  }

  function handleSearch(e) {
    const query = e.target.value;
    searchClear.style.display = query ? 'block' : 'none';
    if (!query) {
      renderSongsTable();
      return;
    }
    const results = searchSongs(query);
    renderSongsTable(results);
  }

  function openSidebar() {
    sidebar.classList.add('open');
    createSidebarOverlay().classList.add('active');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    const overlay = $('.sidebar-overlay');
    if (overlay) overlay.classList.remove('active');
  }

  function openMobilePlayer() {
    mobilePlayer.classList.add('active');
    mobilePlayer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMobilePlayer() {
    mobilePlayer.classList.remove('active');
    mobilePlayer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ==========================================
  // KEYBOARD SHORTCUTS
  // ==========================================
  function keyboardControls(e) {
    // Don't trigger if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    switch (e.key) {
      case ' ':
        e.preventDefault();
        if (state.isPlaying) pauseSong();
        else {
          stopSimulation();
          loadSong(state.currentIndex, true);
        }
        break;
      case 'ArrowRight':
        e.preventDefault();
        nextSong();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        previousSong();
        break;
      case 'ArrowUp':
        e.preventDefault();
        changeVolume(state.volume + 0.05);
        showToast(`Volume: ${Math.round(state.volume * 100)}%`, 'info');
        break;
      case 'ArrowDown':
        e.preventDefault();
        changeVolume(state.volume - 0.05);
        showToast(`Volume: ${Math.round(state.volume * 100)}%`, 'info');
        break;
      case 'm':
      case 'M':
        toggleMute();
        break;
      case 's':
      case 'S':
        toggleShuffle();
        break;
      case 'r':
      case 'R':
        toggleRepeat();
        break;
      case 'f':
      case 'F':
        if (state.songs[state.currentIndex]) {
          toggleFavorite(state.songs[state.currentIndex].id);
        }
        break;
      case 'l':
      case 'L':
        toggleLyrics();
        break;
      case '?':
        shortcutsModal.classList.toggle('active');
        break;
      case 'Escape':
        shortcutsModal.classList.remove('active');
        sleepTimerModal.classList.remove('active');
        lyricsPanel.classList.remove('active');
        closeMobilePlayer();
        closeSidebar();
        break;
    }
  }

  // ==========================================
  // INITIALIZE
  // ==========================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
