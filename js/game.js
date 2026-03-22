(function () {
  'use strict';

  // ==================== DATA ====================
  var STATES = [
    { state: 'Alabama', capital: 'Montgomery' },
    { state: 'Alaska', capital: 'Juneau' },
    { state: 'Arizona', capital: 'Phoenix' },
    { state: 'Arkansas', capital: 'Little Rock' },
    { state: 'California', capital: 'Sacramento' },
    { state: 'Colorado', capital: 'Denver' },
    { state: 'Connecticut', capital: 'Hartford' },
    { state: 'Delaware', capital: 'Dover' },
    { state: 'Florida', capital: 'Tallahassee' },
    { state: 'Georgia', capital: 'Atlanta' },
    { state: 'Hawaii', capital: 'Honolulu' },
    { state: 'Idaho', capital: 'Boise' },
    { state: 'Illinois', capital: 'Springfield' },
    { state: 'Indiana', capital: 'Indianapolis' },
    { state: 'Iowa', capital: 'Des Moines' },
    { state: 'Kansas', capital: 'Topeka' },
    { state: 'Kentucky', capital: 'Frankfort' },
    { state: 'Louisiana', capital: 'Baton Rouge' },
    { state: 'Maine', capital: 'Augusta' },
    { state: 'Maryland', capital: 'Annapolis' },
    { state: 'Massachusetts', capital: 'Boston' },
    { state: 'Michigan', capital: 'Lansing' },
    { state: 'Minnesota', capital: 'Saint Paul', alts: ['St. Paul', 'St Paul'] },
    { state: 'Mississippi', capital: 'Jackson' },
    { state: 'Missouri', capital: 'Jefferson City' },
    { state: 'Montana', capital: 'Helena' },
    { state: 'Nebraska', capital: 'Lincoln' },
    { state: 'Nevada', capital: 'Carson City' },
    { state: 'New Hampshire', capital: 'Concord' },
    { state: 'New Jersey', capital: 'Trenton' },
    { state: 'New Mexico', capital: 'Santa Fe' },
    { state: 'New York', capital: 'Albany' },
    { state: 'North Carolina', capital: 'Raleigh' },
    { state: 'North Dakota', capital: 'Bismarck' },
    { state: 'Ohio', capital: 'Columbus' },
    { state: 'Oklahoma', capital: 'Oklahoma City' },
    { state: 'Oregon', capital: 'Salem' },
    { state: 'Pennsylvania', capital: 'Harrisburg' },
    { state: 'Rhode Island', capital: 'Providence' },
    { state: 'South Carolina', capital: 'Columbia' },
    { state: 'South Dakota', capital: 'Pierre' },
    { state: 'Tennessee', capital: 'Nashville' },
    { state: 'Texas', capital: 'Austin' },
    { state: 'Utah', capital: 'Salt Lake City' },
    { state: 'Vermont', capital: 'Montpelier' },
    { state: 'Virginia', capital: 'Richmond' },
    { state: 'Washington', capital: 'Olympia' },
    { state: 'West Virginia', capital: 'Charleston' },
    { state: 'Wisconsin', capital: 'Madison' },
    { state: 'Wyoming', capital: 'Cheyenne' }
  ];

  // ==================== CONSTANTS ====================
  var BLOCK_HEIGHT = 42;
  var BLOCK_GAP = 3;
  var CORRECT_PER_LEVEL = 5;
  var SPEED_SETTINGS = {
    slow:   { base: 0.045, increment: 0.004 },
    normal: { base: 0.075, increment: 0.013 },
    fast:   { base: 0.112, increment: 0.019 }
  };
  // Speed and voice no longer affect scoring — the time bonus per answer
  // naturally rewards faster play (less time to type = harder to earn bonus).
  var SPAWN_DELAY_CORRECT = 650;
  var SPAWN_DELAY_MISS = 850;
  var INPUT_LOCK_MS = 500;
  var MAX_SPEED = 0.45;
  var isMobileKeyboard = false;

  // ==================== HINTS ====================
  var HINT_STAGE_1_PROGRESS = 0.40;
  var HINT_MIN_DISTANCE = 120;
  var HINT_MIN_DISTANCE_MOBILE = 80;

  // ==================== SPEECH RECOGNITION ====================
  var SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  var speechSupported = !!SpeechRecognitionAPI;
  var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  var SPEECH_MAX_ALTERNATIVES = 5;
  var SPEECH_CORRECTIONS = {
    // ==================== US STATES ====================
    juno: 'juneau',
    juneo: 'juneau',
    junoe: 'juneau',
    boyzee: 'boise',
    boisy: 'boise',
    montpeleer: 'montpelier',
    montpellier: 'montpelier',
    peer: 'pierre',
    pier: 'pierre',
    rolly: 'raleigh',
    ralee: 'raleigh',
    'duh moin': 'des moines',
    'de moine': 'des moines',
    'bat and rouge': 'baton rouge',
    'baton rooge': 'baton rouge',
    helana: 'helena',
    conquered: 'concord',
    'toe peeka': 'topeka',
    'tala hasi': 'tallahassee',
    'a napolis': 'annapolis',
    'hana lulu': 'honolulu',
    'sack ramon toe': 'sacramento',

    // ==================== EUROPE ====================
    'rake ya vick': 'reykjavik',
    'ray kevick': 'reykjavik',
    'va dooz': 'vaduz',
    'brat is lava': 'bratislava',
    tiblisi: 'tbilisi',
    'to please me': 'tbilisi',
    'ta blee c': 'tbilisi',
    liblyana: 'ljubljana',
    'loo bliana': 'ljubljana',
    'boo ca rest': 'bucharest',
    'key ev': 'kyiv',
    'keev': 'kyiv',
    'burn': 'bern',
    'baron': 'bern',

    // ==================== ASIA ====================
    'new deli': 'new delhi',
    'islam a bad': 'islamabad',
    'islama bad': 'islamabad',
    'islam abad': 'islamabad',
    'nom pen': 'phnom penh',
    'nom penh': 'phnom penh',
    'fenom pen': 'phnom penh',
    'tie pay': 'taipei',
    'daka': 'dhaka',
    'docka': 'dhaka',
    'tim poo': 'thimphu',
    'timpoo': 'thimphu',
    'vee en chan': 'vientiane',
    'vee in tee an': 'vientiane',
    'nay pee daw': 'naypyidaw',
    'ash ga bot': 'ashgabat',
    'bish kek': 'bishkek',
    'do shan bay': 'dushanbe',
    'as tana': 'astana',
    'oo lan ba tar': 'ulaanbaatar',
    'ulan bator': 'ulaanbaatar',

    // ==================== MIDDLE EAST ====================
    'ree odd': 'riyadh',
    'abu dobby': 'abu dhabi',
    'a man': 'amman',
    'ah man': 'amman',
    'bay root': 'beirut',
    'doe ha': 'doha',
    'ma nama': 'manama',
    'muh nama': 'manama',
    'musk cat': 'muscat',
    'musket': 'muscat',
    'sa nah': 'sanaa',

    // ==================== AFRICA ====================
    yaunde: 'yaounde',
    'ya unde': 'yaounde',
    'yown day': 'yaounde',
    wagadugu: 'ouagadougou',
    'ouaga dougou': 'ouagadougou',
    'waga doo goo': 'ouagadougou',
    noakshot: 'nouakchott',
    'noo ak shot': 'nouakchott',
    'pray toria': 'pretoria',
    'adis ababa': 'addis ababa',
    'add is a baba': 'addis ababa',
    'doe doe ma': 'dodoma',
    'al jeers': 'algiers',
    'key golly': 'kigali',
    'cam paula': 'kampala',
    'ma poo toe': 'maputo',
    'yam a soo cro': 'yamoussoukro',
    'yama sucro': 'yamoussoukro',
    'gaba rone': 'gaborone',
    'gab a roan': 'gaborone',
    'vin hook': 'windhoek',
    'win dook': 'windhoek',
    'car tomb': 'khartoum',
    'en ja mena': "n'djamena",
    'ninja mena': "n'djamena",
    'moga dish oo': 'mogadishu',
    'az mara': 'asmara',
    'ja booty': 'djibouti',
    jibuti: 'djibouti',
    'low may': 'lome',
    'em ba ban': 'mbabane',
    'imba bahn': 'mbabane',
    'ma sair oo': 'maseru',
    'mo roni': 'moroni',
    'pry ah': 'praia',
    'con a cree': 'conakry',
    'ban ghee': 'bangui',
    'ban jewel': 'banjul',

    // ==================== AMERICAS ====================
    keto: 'quito',
    'key toe': 'quito',
    quitoe: 'quito',
    'bogo tah': 'bogota',
    brazilia: 'brasilia',
    'bway nos eye rays': 'buenos aires',
    'bueno saires': 'buenos aires',
    'a soon see own': 'asuncion',
    'tay goo see gal pa': 'tegucigalpa',
    'teguce a galpa': 'tegucigalpa',
    'ma nag wa': 'managua',
    'port o prince': 'port-au-prince',
    'para mari bo': 'paramaribo',
    'bell mo pan': 'belmopan',

    // ==================== OCEANIA ====================
    'can bera': 'canberra',
    'can berry': 'canberra',
    'sue va': 'suva',
    'ah pea ah': 'apia',
    'nuku alofa': "nuku'alofa",
    'nuke a loaf a': "nuku'alofa",
    'ho nee ara': 'honiara',
    'ta ra wa': 'tarawa',
    'foo na foo tee': 'funafuti',
    'nerd el mud': 'ngerulmud',
    'na girl mud': 'ngerulmud',
    'ma juro': 'majuro',
    'pal a keer': 'palikir',
    'ya ren': 'yaren'
  };
  var recognition = null;
  var speechActive = false;
  var voiceMode = false;
  var speechProcessing = false;
  var voicePreference = false;
  var voiceGatePending = null;
  var MIC_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="1" width="6" height="11" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>';

  // ==================== AUDIO ====================
  var audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playCorrectSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Ascending two-tone chime
    [523, 659].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.18, t + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + i * 0.1);
      osc.stop(t + i * 0.1 + 0.25);
    });
  }

  function playWrongSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 160;
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  function playCloseSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Two soft descending notes — "almost but not quite"
    [440, 370].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.14, t + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + i * 0.12);
      osc.stop(t + i * 0.12 + 0.18);
    });
  }

  function playMissSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Soft thump — triangle wave dropping in pitch
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.15);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  function playLevelUpSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Ascending arpeggio
    [523, 659, 784, 1047].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, t + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + i * 0.09);
      osc.stop(t + i * 0.09 + 0.3);
    });
  }

  function playGameOverSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Descending sad tone
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(180, t + 0.8);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.8);
  }

  function playTickSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  function playGoSound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 1175;
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  // ==================== STATE ====================
  var game = {
    state: 'menu',
    mode: 'us',
    difficulty: null,
    score: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    stackHeight: 0,
    currentBlock: null,
    queue: [],
    animFrame: null,
    lastTime: 0,
    spawnTimer: null,
    highScore: 0,
    soundEnabled: false,
    speed: 'normal',
    answeredSet: {},
    missedSet: {},
    stackedBlocks: [],
    datasetSize: 0,
    gameStartTime: 0,
    voiceUsed: false,
    totalBlocksSpawned: 0,
    totalResponseTime: 0,
    hintsEnabled: false,
    hintsShownCount: 0
  };

  function getDataset() {
    if (game.mode !== 'world') return STATES;
    var maxTier;
    if (game.difficulty === 'easy') maxTier = 1;
    else if (game.difficulty === 'medium') maxTier = 2;
    else maxTier = 3;
    return COUNTRIES.filter(function (c) { return c.tier <= maxTier; });
  }

  function highScoreKey() {
    if (game.mode === 'world' && game.difficulty) {
      return 'cc_highScore_world_' + game.difficulty;
    }
    return 'cc_highScore_' + game.mode;
  }

  function scoresKey() {
    if (game.mode === 'world' && game.difficulty) {
      return 'cc_scores_world_' + game.difficulty;
    }
    return 'cc_scores_' + game.mode;
  }

  // ==================== DOM ====================
  var els = {};

  function cacheDom() {
    els.container = document.getElementById('game-container');
    els.startScreen = document.getElementById('start-screen');
    els.gameScreen = document.getElementById('game-screen');
    els.gameoverScreen = document.getElementById('gameover-screen');
    els.playArea = document.getElementById('play-area');
    els.dangerOverlay = document.getElementById('danger-overlay');
    els.scoreVal = document.getElementById('score-val');
    els.levelVal = document.getElementById('level-val');
    els.streakVal = document.getElementById('streak-val');
    els.input = document.getElementById('answer-input');
    els.submitBtn = document.getElementById('submit-btn');
    // Desktop mic button (created dynamically if speech is supported, or as unsupported hint for Safari)
    if (speechSupported || isSafari) {
      var micBtn = document.createElement('button');
      micBtn.id = 'mic-btn';
      micBtn.type = 'button';
      micBtn.setAttribute('aria-label', 'Voice input');
      micBtn.innerHTML = MIC_SVG;
      if (!speechSupported) micBtn.classList.add('mic-unsupported');
      document.getElementById('input-area').appendChild(micBtn);
      els.micBtn = micBtn;
    }

    els.modeButtons = document.querySelectorAll('.btn-mode');
    els.sliderTrack = document.getElementById('mode-slider-track');
    els.btnLeaderboard = document.getElementById('btn-leaderboard');
    els.leaderboardScreen = document.getElementById('leaderboard-screen');
    els.leaderboardContent = document.getElementById('leaderboard-content');
    els.btnBackToMenu = document.getElementById('btn-back-to-menu');
    els.bestUs = document.getElementById('best-us');
    els.bestWorld = document.getElementById('best-world');
    els.btnBackToModes = document.getElementById('btn-back-to-modes');
    els.difficultyButtons = document.querySelectorAll('.btn-difficulty');
    els.restartBtn = document.getElementById('restart-btn');
    els.finalScore = document.getElementById('final-score');
    els.finalCorrect = document.getElementById('final-correct');
    els.finalStreak = document.getElementById('final-streak');
    els.finalHigh = document.getElementById('final-high');
    els.finalAvgSpeed = document.getElementById('final-avg-speed');
    els.finalDuration = document.getElementById('final-duration');
    els.finalBadges = document.getElementById('final-badges');
    els.finalNudge = document.getElementById('final-nudge');
    els.newHigh = document.getElementById('new-high');
    els.quitBtn = document.getElementById('quit-btn');
    els.quitConfirm = document.getElementById('quit-confirm');
    els.quitYes = document.getElementById('quit-yes');
    els.quitNo = document.getElementById('quit-no');
    els.soundToggleMenu = document.getElementById('sound-toggle-menu');
    els.soundToggleGame = document.getElementById('sound-toggle-game');
    els.speedButtons = document.querySelectorAll('.btn-speed');
    els.speedToggleGame = document.getElementById('speed-toggle-game');
    els.victoryScreen = document.getElementById('victory-screen');
    els.victoryHeading = document.getElementById('victory-heading');
    els.victorySub = document.getElementById('victory-sub');
    els.victoryBadge = document.getElementById('victory-badge');
    els.victoryScore = document.getElementById('victory-score');
    els.victoryCorrect = document.getElementById('victory-correct');
    els.victoryStreak = document.getElementById('victory-streak');
    els.victoryHigh = document.getElementById('victory-high');
    els.victoryAvgSpeed = document.getElementById('victory-avg-speed');
    els.victoryDuration = document.getElementById('victory-duration');
    els.victoryBadges = document.getElementById('victory-badges');
    els.victoryNudge = document.getElementById('victory-nudge');
    els.victoryNewHigh = document.getElementById('victory-new-high');
    els.victoryModeLabel = document.getElementById('victory-mode-label');
    els.victoryRestartBtn = document.getElementById('victory-restart-btn');
    els.progressVal = document.getElementById('progress-val');
    els.hintsCheckbox = document.getElementById('hints-checkbox');
    els.voiceToggleMenu = document.getElementById('voice-toggle-menu');
    els.voiceGateScreen = document.getElementById('voice-gate-screen');
    els.voiceGateYes = document.getElementById('voice-gate-yes');
    els.voiceGateNo = document.getElementById('voice-gate-no');
  }

  // ==================== SOUND TOGGLE ====================
  function initSound() {
    try {
      game.soundEnabled = localStorage.getItem('cc_sound') === '1';
    } catch (e) {
      game.soundEnabled = false;
    }
    updateSoundButtons();
  }

  function toggleSound() {
    game.soundEnabled = !game.soundEnabled;
    try {
      localStorage.setItem('cc_sound', game.soundEnabled ? '1' : '0');
    } catch (e) { /* silent */ }
    updateSoundButtons();
  }

  function updateSoundButtons() {
    var icon = game.soundEnabled ? '\uD83D\uDD0A' : '\uD83D\uDD07';
    var cls = game.soundEnabled ? 'sound-toggle on' : 'sound-toggle';
    els.soundToggleMenu.textContent = icon;
    els.soundToggleMenu.className = cls;
    els.soundToggleGame.textContent = icon;
    els.soundToggleGame.className = cls;
  }

  // ==================== SPEECH RECOGNITION LOGIC ====================
  function showSpeechTip(anchorEl, message) {
    // Remove any existing tip
    var existing = document.querySelector('.speech-unsupported-tip');
    if (existing) existing.remove();

    var tip = document.createElement('div');
    tip.className = 'speech-unsupported-tip';
    tip.textContent = message;
    document.body.appendChild(tip);

    // Position above the anchor button, horizontally centered via CSS
    var rect = anchorEl.getBoundingClientRect();
    tip.style.top = rect.top - 8 + 'px';

    // Auto-dismiss
    setTimeout(function () { tip.remove(); }, 4000);
  }

  function getActiveMicBtn() {
    if (isMobileKeyboard && els.kbMicBtn) return els.kbMicBtn;
    if (els.micBtn) return els.micBtn;
    return null;
  }

  function initSpeech() {
    // Wire up unsupported-browser click handlers (Safari)
    if (!speechSupported) {
      var browserMsg = 'Voice mode is not supported in this browser. Try Chrome or Edge.';
      if (els.micBtn) {
        els.micBtn.addEventListener('click', function () {
          showSpeechTip(els.micBtn, browserMsg);
        });
      }
      if (els.kbMicBtn) {
        var unsupportedHandler = function (e) {
          e.preventDefault();
          showSpeechTip(els.kbMicBtn, browserMsg);
        };
        els.kbMicBtn.addEventListener('touchstart', unsupportedHandler, { passive: false });
        els.kbMicBtn.addEventListener('click', unsupportedHandler);
      }
      return;
    }

    recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = SPEECH_MAX_ALTERNATIVES;

    recognition.onresult = function (e) {
      // Ignore speech while input is locked (between blocks)
      if (els.input.disabled) return;
      var latest = e.results[e.results.length - 1];
      var transcript = latest[0].transcript;
      // Show live transcript as user speaks (reduces perceived lag)
      els.input.value = transcript;
      if (latest.isFinal) {
        clearSpeechProcessing();
        handleSpeechSubmit(latest);
      } else if (transcript.trim().length > 0) {
        // Pause block while speech recognition finalizes the result
        setSpeechProcessing();
      }
    };

    recognition.onend = function () {
      clearSpeechProcessing();
      speechActive = false;
      // Continuous mode may end unexpectedly (browser timeout, network).
      // Auto-restart if voice mode is still active.
      if (voiceMode && game.state === 'playing') {
        setTimeout(function () {
          if (voiceMode && game.state === 'playing') {
            startRecognition();
          }
        }, 250);
      }
    };

    recognition.onerror = function (e) {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        speechActive = false;
        disableVoiceMode();
        // Show tip explaining the permission issue
        var anchor = getActiveMicBtn();
        if (anchor) {
          var msg = /iP(hone|ad|od)/i.test(navigator.userAgent)
            ? 'Enable Speech Recognition in Settings \u2192 Privacy & Security'
            : 'Microphone permission is required for voice mode';
          showSpeechTip(anchor, msg);
        }
      }
      // Other errors (no-speech, network, etc.) — onend handles restart
    };

    // Wire up click handlers
    if (els.micBtn) {
      els.micBtn.addEventListener('click', toggleSpeech);
    }
    if (els.kbMicBtn) {
      els.kbMicBtn.addEventListener('touchstart', function (e) {
        e.preventDefault();
        toggleSpeech();
      }, { passive: false });
      els.kbMicBtn.addEventListener('click', function (e) {
        e.preventDefault();
        toggleSpeech();
      });
    }
  }

  function toggleSpeech() {
    if (!recognition) return;
    if (game.state !== 'playing') return;

    voiceMode = !voiceMode;
    updateMicButtons();

    // Sync preference to persist across rounds
    voicePreference = voiceMode;
    saveVoicePreference();
    updateVoiceToggle();

    if (voiceMode) {
      game.voiceUsed = true;
      if (isMobileKeyboard) {
        els.gameScreen.classList.add('voice-mode-active');
        els.input.placeholder = 'Say the capital\u2026';
        recalcStackPositions();
      }
      if (!els.input.disabled) {
        startRecognition();
      }
    } else {
      stopRecognition();
      clearSpeechProcessing();
      if (isMobileKeyboard) {
        els.gameScreen.classList.remove('voice-mode-active');
        els.input.placeholder = 'Type the capital\u2026';
        recalcStackPositions();
      }
    }
  }

  function startRecognition() {
    if (!recognition || speechActive) return;
    try {
      recognition.start();
      speechActive = true;
    } catch (e) { /* already started */ }
  }

  function stopRecognition() {
    if (!recognition || !speechActive) return;
    try { recognition.abort(); } catch (e) { /* silent */ }
    speechActive = false;
  }

  function disableVoiceMode() {
    voiceMode = false;
    stopRecognition();
    clearSpeechProcessing();
    updateMicButtons();
    if (isMobileKeyboard) {
      els.gameScreen.classList.remove('voice-mode-active');
      els.input.placeholder = 'Type the capital\u2026';
      recalcStackPositions();
    }
  }

  function updateMicButtons() {
    if (els.micBtn) {
      if (voiceMode) els.micBtn.classList.add('listening');
      else els.micBtn.classList.remove('listening');
    }
    if (els.kbMicBtn) {
      if (voiceMode) els.kbMicBtn.classList.add('listening');
      else els.kbMicBtn.classList.remove('listening');
    }
  }

  function setSpeechProcessing() {
    if (speechProcessing) return;
    speechProcessing = true;
    if (els.kbDisplay) els.kbDisplay.classList.add('speech-processing-parent');
    if (game.currentBlock && game.currentBlock.element) {
      game.currentBlock.element.classList.add('speech-paused');
    }
  }

  function clearSpeechProcessing() {
    if (!speechProcessing) return;
    speechProcessing = false;
    if (els.kbDisplay) els.kbDisplay.classList.remove('speech-processing-parent');
    // Clean up any block that might still have the class
    var pausedBlocks = els.playArea.querySelectorAll('.speech-paused');
    for (var i = 0; i < pausedBlocks.length; i++) {
      pausedBlocks[i].classList.remove('speech-paused');
    }
  }

  function addSpeechCandidate(candidates, seen, candidate) {
    var cleaned = (candidate || '').trim();
    if (!cleaned) return;
    var key = norm(cleaned);
    if (!key || seen[key]) return;
    seen[key] = true;
    candidates.push(cleaned);
  }

  function getSpeechCandidates(result) {
    var candidates = [];
    var seen = {};
    for (var i = 0; i < result.length; i++) {
      if (!result[i] || !result[i].transcript) continue;
      var transcript = result[i].transcript.trim();
      if (!transcript) continue;
      addSpeechCandidate(candidates, seen, transcript);
      var corrected = SPEECH_CORRECTIONS[norm(transcript)];
      if (corrected) addSpeechCandidate(candidates, seen, corrected);
    }
    return candidates;
  }

  function submitCandidates(candidates) {
    if (game.state !== 'playing' || !game.currentBlock) return;
    var closeCandidate = null;
    for (var i = 0; i < candidates.length; i++) {
      var candidate = candidates[i];
      if (isCorrect(candidate, game.currentBlock)) {
        els.input.value = candidate;
        correctAnswer();
        return;
      }
      if (!closeCandidate && isClose(candidate, game.currentBlock)) {
        closeCandidate = candidate;
      }
    }
    if (closeCandidate) {
      els.input.value = closeCandidate;
      closeAnswer();
      return;
    }
    els.input.value = candidates[0] || '';
    wrongAnswer();
  }

  function handleSpeechSubmit(result) {
    var candidates = getSpeechCandidates(result);
    if (!candidates.length) return;
    els.input.value = candidates[0];
    submitCandidates(candidates);
  }

  // ==================== SPEED SETTING ====================
  var SPEED_ICONS = { slow: '\uD83D\uDC22', normal: '\uD83D\uDC07', fast: '\uD83D\uDE80' };
  var SPEED_ORDER = ['slow', 'normal', 'fast'];

  function initSpeed() {
    try {
      var saved = localStorage.getItem('cc_speed');
      if (saved && SPEED_SETTINGS[saved]) {
        game.speed = saved;
      }
    } catch (e) { /* silent */ }
    updateSpeedButtons();
  }

  function setSpeed(speed) {
    game.speed = speed;
    try {
      localStorage.setItem('cc_speed', speed);
    } catch (e) { /* silent */ }
    // Apply immediately to the current falling block
    if (game.currentBlock) {
      game.currentBlock.speed = getSpeed();
    }
    updateSpeedButtons();
  }

  function cycleSpeed() {
    var idx = SPEED_ORDER.indexOf(game.speed);
    var next = SPEED_ORDER[(idx + 1) % SPEED_ORDER.length];
    setSpeed(next);
  }

  function updateSpeedButtons() {
    // Start screen segmented control
    els.speedButtons.forEach(function (btn) {
      if (btn.getAttribute('data-speed') === game.speed) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    // Game header emoji toggle
    els.speedToggleGame.textContent = SPEED_ICONS[game.speed] || SPEED_ICONS.normal;
  }

  // ==================== HINTS INIT ====================
  function initHints() {
    try {
      game.hintsEnabled = localStorage.getItem('cc_hints') === '1';
    } catch (e) {
      game.hintsEnabled = false;
    }
    els.hintsCheckbox.checked = game.hintsEnabled;
  }

  function toggleHints() {
    game.hintsEnabled = els.hintsCheckbox.checked;
    try {
      localStorage.setItem('cc_hints', game.hintsEnabled ? '1' : '0');
    } catch (e) { /* silent */ }
  }

  // ==================== VOICE PREFERENCE ====================
  function initVoice() {
    try {
      voicePreference = localStorage.getItem('cc_voice') === '1';
    } catch (e) {
      voicePreference = false;
    }
    updateVoiceToggle();
  }

  function saveVoicePreference() {
    try {
      localStorage.setItem('cc_voice', voicePreference ? '1' : '0');
    } catch (e) { /* silent */ }
  }

  function updateVoiceToggle() {
    if (!els.voiceToggleMenu) return;
    els.voiceToggleMenu.innerHTML = MIC_SVG;
    if (voicePreference) {
      els.voiceToggleMenu.classList.add('on');
    } else {
      els.voiceToggleMenu.classList.remove('on');
    }
    if (!speechSupported && !isSafari) {
      els.voiceToggleMenu.classList.add('hidden');
    }
  }

  function checkMicPermission(callback) {
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'microphone' }).then(function (result) {
        callback(result.state);
      }).catch(function () {
        callback('prompt');
      });
    } else {
      callback('prompt');
    }
  }

  function requestMicPermission(callback) {
    if (!recognition) { callback(false); return; }
    var handled = false;
    var origOnEnd = recognition.onend;
    var origOnError = recognition.onerror;

    function finish(granted) {
      if (handled) return;
      handled = true;
      recognition.onend = origOnEnd;
      recognition.onerror = origOnError;
      callback(granted);
    }

    recognition.onend = function () { finish(true); };
    recognition.onerror = function (e) {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        finish(false);
      } else {
        finish(true);
      }
    };

    try {
      recognition.start();
      setTimeout(function () {
        try { recognition.abort(); } catch (e) { /* silent */ }
      }, 500);
    } catch (e) {
      finish(false);
    }
  }

  function toggleVoicePreference() {
    if (!speechSupported) {
      showSpeechTip(els.voiceToggleMenu, 'Voice mode is not supported in this browser. Try Chrome or Edge.');
      return;
    }
    if (!voicePreference) {
      checkMicPermission(function (state) {
        if (state === 'denied') {
          showSpeechTip(els.voiceToggleMenu, 'Microphone blocked. Enable it in browser settings.');
          return;
        }
        if (state === 'prompt') {
          requestMicPermission(function (granted) {
            if (granted) {
              voicePreference = true;
              saveVoicePreference();
              updateVoiceToggle();
            } else {
              showSpeechTip(els.voiceToggleMenu, 'Microphone permission is required for voice mode.');
            }
          });
          return;
        }
        voicePreference = true;
        saveVoicePreference();
        updateVoiceToggle();
      });
    } else {
      voicePreference = false;
      saveVoicePreference();
      updateVoiceToggle();
    }
  }

  // ==================== VOICE GATE ====================
  function showVoiceGate(mode, difficulty) {
    voiceGatePending = { mode: mode, difficulty: difficulty };

    var title = document.getElementById('voice-gate-title');
    var desc = document.getElementById('voice-gate-desc');
    var yesLabel = document.getElementById('voice-gate-yes-label');
    var noLabel = document.getElementById('voice-gate-no-label');

    if (isMobileKeyboard) {
      title.textContent = 'How do you want to play?';
      desc.textContent = 'Voice mode lets you speak your answers \u2014 no keyboard needed!';
      yesLabel.textContent = 'Voice Mode';
      noLabel.textContent = 'Keyboard';
    } else {
      title.textContent = 'Want to enable voice too?';
      desc.textContent = 'Speak answers alongside your keyboard. Both work at the same time.';
      yesLabel.textContent = 'Enable Voice';
      noLabel.textContent = 'No Thanks';
    }

    showScreen('voice-gate');
  }

  function handleVoiceGateChoice(enableVoice) {
    try {
      localStorage.setItem('cc_inputMode', 'chosen');
    } catch (e) { /* silent */ }

    if (enableVoice && speechSupported) {
      requestMicPermission(function (granted) {
        voicePreference = granted;
        saveVoicePreference();
        updateVoiceToggle();
        proceedAfterGate();
      });
    } else {
      voicePreference = false;
      saveVoicePreference();
      updateVoiceToggle();
      proceedAfterGate();
    }
  }

  function proceedAfterGate() {
    if (voiceGatePending) {
      var pending = voiceGatePending;
      voiceGatePending = null;
      game.difficulty = pending.difficulty;
      startGame(pending.mode);
    }
  }

  function maybeShowGateOrStart(mode, difficulty) {
    if (!speechSupported) {
      game.difficulty = difficulty;
      startGame(mode);
      return;
    }
    var gateCompleted = false;
    try {
      gateCompleted = !!localStorage.getItem('cc_inputMode');
    } catch (e) { /* silent */ }

    if (!gateCompleted) {
      showVoiceGate(mode, difficulty);
    } else {
      game.difficulty = difficulty;
      startGame(mode);
    }
  }

  function getHintText(capital, stage) {
    var lettersToShow = Math.max(0, stage);
    var shownLetters = 0;
    var out = '';
    for (var i = 0; i < capital.length; i++) {
      var ch = capital[i];
      if (ch === ' ') {
        out += ' ';
      } else if (shownLetters < lettersToShow) {
        out += ch;
        shownLetters++;
      } else {
        out += '_';
      }
    }
    return out;
  }

  function updateBlockHint(block) {
    var hintEl = block.element.querySelector('.block-hint');
    if (!hintEl) return;

    if (block.hintStage === 0) {
      hintEl.classList.remove('visible');
    } else {
      hintEl.textContent = getHintText(block.capital, block.hintStage);
      hintEl.classList.add('visible');
      block.hintShown = true;
      if (!block.element.classList.contains('hinted')) {
        block.element.classList.add('hinted');
      }
    }
  }

  // ==================== MOBILE VIEWPORT FIX ====================
  function initViewportFix() {
    if (!window.visualViewport) return;

    function updateHeight() {
      els.container.style.height = window.visualViewport.height + 'px';
      window.scrollTo(0, 0);

      if (game.state === 'playing' && game.stackedBlocks.length > 0) {
        recalcStackPositions();
      }
    }

    window.visualViewport.addEventListener('resize', updateHeight);
    window.visualViewport.addEventListener('scroll', function () {
      window.scrollTo(0, 0);
    });

    updateHeight();
  }

  // ==================== MOBILE KEYBOARD ====================
  var kbDisplay = null;
  var kbDisplayText = null;
  var kbCursor = null;
  var kbText = '';
  var kbDisabled = false;
  var kbPlaceholder = 'Type the capital\u2026';
  var kbSelectAll = false;

  function initMobileKeyboard() {
    var forceParam = /[?&]forcemobile=1/.test(window.location.search);
    isMobileKeyboard = forceParam ||
      (('ontouchstart' in window || navigator.maxTouchPoints > 0)
        && window.innerWidth <= 600);
    if (!isMobileKeyboard) return;

    // Mobile-specific game balance: smaller blocks, slower speeds
    BLOCK_HEIGHT = 28;
    MAX_SPEED = 0.32;
    INPUT_LOCK_MS = 350;

    // Build keyboard DOM
    var kb = document.createElement('div');
    kb.id = 'mobile-keyboard';

    // Display bar
    kbDisplay = document.createElement('div');
    kbDisplay.className = 'kb-display';
    kbDisplayText = document.createElement('span');
    kbDisplayText.className = 'kb-display-text placeholder';
    kbDisplayText.textContent = kbPlaceholder;
    kbCursor = document.createElement('span');
    kbCursor.className = 'kb-display-cursor';
    kbDisplay.appendChild(kbDisplayText);
    kbDisplay.appendChild(kbCursor);

    // Mobile mic button inside display bar
    if (speechSupported || isSafari) {
      var kbMic = document.createElement('button');
      kbMic.type = 'button';
      kbMic.className = 'kb-mic-btn';
      if (!speechSupported) kbMic.classList.add('mic-unsupported');
      kbMic.setAttribute('tabindex', '-1');
      kbMic.setAttribute('aria-label', 'Voice input');
      kbMic.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="1" width="6" height="11" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>';
      kbDisplay.appendChild(kbMic);
      els.kbMicBtn = kbMic;
    }

    els.kbDisplay = kbDisplay;
    kb.appendChild(kbDisplay);

    // Key rows
    var rows = [
      ['Q','W','E','R','T','Y','U','I','O','P'],
      ['A','S','D','F','G','H','J','K','L'],
      ['_SUBMIT','Z','X','C','V','B','N','M','_BKSP'],
      ['_SPACE']
    ];

    for (var r = 0; r < rows.length; r++) {
      var rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      if (r === 1) rowEl.classList.add('kb-row-inset');
      for (var k = 0; k < rows[r].length; k++) {
        var key = rows[r][k];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('tabindex', '-1');

        if (key === '_SUBMIT') {
          btn.className = 'kb-key kb-key-submit';
          btn.textContent = 'GO';
          btn.setAttribute('data-action', 'submit');
        } else if (key === '_BKSP') {
          btn.className = 'kb-key kb-key-backspace';
          btn.innerHTML = '&#9003;';
          btn.setAttribute('data-action', 'backspace');
        } else if (key === '_SPACE') {
          btn.className = 'kb-key kb-key-space';
          btn.textContent = 'SPACE';
          btn.setAttribute('data-action', 'space');
        } else {
          btn.className = 'kb-key';
          btn.textContent = key;
          btn.setAttribute('data-letter', key);
        }
        rowEl.appendChild(btn);
      }
      kb.appendChild(rowEl);
    }

    // Add to game screen
    els.gameScreen.appendChild(kb);
    els.gameScreen.classList.add('mobile-kb-active');

    // Prevent native keyboard
    els.input.readOnly = true;
    els.input.setAttribute('inputmode', 'none');
    els.input.addEventListener('focus', function (e) {
      e.target.blur();
    });

    // Apply proxy layer
    applyInputProxy();

    // Attach key events
    var touched = false;
    kb.addEventListener('touchstart', function (e) {
      var btn = e.target.closest('.kb-key');
      if (!btn) return;
      e.preventDefault();
      touched = true;
      handleKeyTap(btn);
      btn.classList.add('active');
      setTimeout(function () { btn.classList.remove('active'); }, 60);
    }, { passive: false });
    kb.addEventListener('click', function (e) {
      if (touched) { touched = false; return; }
      var btn = e.target.closest('.kb-key');
      if (!btn) return;
      handleKeyTap(btn);
    });
  }

  function applyInputProxy() {
    // Proxy .value
    Object.defineProperty(els.input, 'value', {
      get: function () { return kbText; },
      set: function (v) { kbText = v; kbSelectAll = false; updateKbDisplay(); },
      configurable: true
    });

    // Proxy .disabled
    Object.defineProperty(els.input, 'disabled', {
      get: function () { return kbDisabled; },
      set: function (v) { kbDisabled = !!v; updateKbDisplay(); },
      configurable: true
    });

    // Proxy .placeholder
    Object.defineProperty(els.input, 'placeholder', {
      get: function () { return kbPlaceholder; },
      set: function (v) { kbPlaceholder = v; updateKbDisplay(); },
      configurable: true
    });

    // Proxy .focus() and .select()
    els.input.focus = function () { /* no-op */ };
    els.input.select = function () {
      if (kbText) {
        kbSelectAll = true;
        kbDisplay.classList.add('selected');
      }
    };

    // Proxy classList to mirror feedback classes to display bar
    var feedbackClasses = ['shake', 'shake-soft', 'wrong', 'close', 'locked', 'game-active'];
    var origAdd = els.input.classList.add.bind(els.input.classList);
    var origRemove = els.input.classList.remove.bind(els.input.classList);

    els.input.classList.add = function () {
      origAdd.apply(null, arguments);
      for (var i = 0; i < arguments.length; i++) {
        if (feedbackClasses.indexOf(arguments[i]) !== -1) {
          kbDisplay.classList.add(arguments[i]);
        }
      }
    };
    els.input.classList.remove = function () {
      origRemove.apply(null, arguments);
      for (var i = 0; i < arguments.length; i++) {
        if (feedbackClasses.indexOf(arguments[i]) !== -1) {
          kbDisplay.classList.remove(arguments[i]);
        }
      }
    };
  }

  function updateKbDisplay() {
    if (kbText) {
      kbDisplayText.textContent = kbText;
      kbDisplayText.classList.remove('placeholder');
    } else {
      kbDisplayText.textContent = kbPlaceholder;
      kbDisplayText.classList.add('placeholder');
    }
    kbCursor.style.display = kbDisabled ? 'none' : '';
    if (!kbText && kbDisabled) kbCursor.style.display = 'none';
  }

  function handleKeyTap(btn) {
    if (kbDisabled) return;

    var action = btn.getAttribute('data-action');
    var letter = btn.getAttribute('data-letter');

    if (action === 'submit') {
      handleSubmit();
      return;
    }

    if (action === 'backspace') {
      if (kbSelectAll) {
        kbText = '';
        kbSelectAll = false;
        kbDisplay.classList.remove('selected');
      } else {
        kbText = kbText.slice(0, -1);
      }
      updateKbDisplay();
      return;
    }

    // Letter or space
    if (kbSelectAll) {
      kbText = '';
      kbSelectAll = false;
      kbDisplay.classList.remove('selected');
    }

    if (action === 'space') {
      kbText += ' ';
    } else if (letter) {
      kbText += letter;
    }
    updateKbDisplay();
  }

  // ==================== INIT ====================
  function init() {
    cacheDom();
    initViewportFix();
    initMobileKeyboard();
    migrateOldWorldScore();
    migrateToScoreCards();
    loadHighScore();
    initSound();
    initSpeed();
    initHints();
    initVoice();
    initSpeech();
    setupEvents();
    showScreen('menu');

    // Fade in settings after localStorage hydration to avoid flash of default state
    var bottomGroup = document.querySelector('.start-group-bottom');
    if (bottomGroup) bottomGroup.classList.add('hydrated');
  }

  function migrateToScoreCards() {
    var keys = ['us', 'world_easy', 'world_medium', 'world_hard'];
    for (var i = 0; i < keys.length; i++) {
      var oldKey = 'cc_highScore_' + keys[i];
      var newKey = 'cc_scores_' + keys[i];
      try {
        if (localStorage.getItem(oldKey) && !localStorage.getItem(newKey)) {
          var oldScore = parseInt(localStorage.getItem(oldKey), 10) || 0;
          if (oldScore > 0) {
            var entry = {
              score: oldScore, rawScore: oldScore,
              speed: 'normal', voice: false, mobile: false,
              accuracy: 0, bestStreak: 0, avgResponseTime: 0,
              duration: 0, date: ''
            };
            localStorage.setItem(newKey, JSON.stringify([entry]));
          }
        }
      } catch (e) { /* silent */ }
    }
  }

  function migrateOldWorldScore() {
    try {
      var old = localStorage.getItem('cc_highScore_world');
      if (old && !localStorage.getItem('cc_highScore_world_medium')) {
        localStorage.setItem('cc_highScore_world_medium', old);
      }
    } catch (e) { /* silent */ }
  }

  function setupEvents() {
    els.modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-mode');
        if (mode === 'world') {
          els.container.setAttribute('data-mode', 'world');
          els.sliderTrack.classList.add('show-difficulty');
        } else {
          game.difficulty = null;
          maybeShowGateOrStart(mode, null);
        }
      });
    });
    els.btnBackToModes.addEventListener('click', function () {
      els.container.removeAttribute('data-mode');
      els.sliderTrack.classList.remove('show-difficulty');
    });
    els.difficultyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var diff = btn.getAttribute('data-difficulty');
        maybeShowGateOrStart('world', diff);
      });
    });
    els.btnLeaderboard.addEventListener('click', function () {
      showScreen('leaderboard');
    });
    els.btnBackToMenu.addEventListener('click', function () {
      showScreen('menu');
    });
    els.restartBtn.addEventListener('click', function () {
      els.sliderTrack.classList.remove('show-difficulty');
      showScreen('menu');
    });
    els.victoryRestartBtn.addEventListener('click', function () {
      els.sliderTrack.classList.remove('show-difficulty');
      showScreen('menu');
    });
    els.submitBtn.addEventListener('click', handleSubmit);
    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    });
    els.playArea.addEventListener('click', function () {
      if (game.state === 'playing') els.input.focus();
    });
    els.quitBtn.addEventListener('click', showQuitConfirm);
    els.quitYes.addEventListener('click', confirmQuit);
    els.quitNo.addEventListener('click', cancelQuit);
    els.soundToggleMenu.addEventListener('click', toggleSound);
    els.soundToggleMenu.parentElement.addEventListener('click', function (e) {
      if (e.target !== els.soundToggleMenu) toggleSound();
    });
    els.soundToggleGame.addEventListener('click', toggleSound);
    els.speedButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSpeed(btn.getAttribute('data-speed'));
      });
    });
    els.speedToggleGame.addEventListener('click', cycleSpeed);
    els.hintsCheckbox.addEventListener('change', toggleHints);
    // Voice gate buttons
    if (els.voiceGateYes) {
      els.voiceGateYes.addEventListener('click', function () {
        handleVoiceGateChoice(true);
      });
    }
    if (els.voiceGateNo) {
      els.voiceGateNo.addEventListener('click', function () {
        handleVoiceGateChoice(false);
      });
    }
    // Voice toggle on start screen
    if (els.voiceToggleMenu) {
      els.voiceToggleMenu.addEventListener('click', toggleVoicePreference);
      els.voiceToggleMenu.parentElement.addEventListener('click', function (e) {
        if (e.target !== els.voiceToggleMenu) toggleVoicePreference();
      });
    }
  }

  // ==================== SCREENS ====================
  function showScreen(name) {
    els.startScreen.style.display = name === 'menu' ? 'flex' : 'none';
    els.voiceGateScreen.style.display = name === 'voice-gate' ? 'flex' : 'none';
    els.leaderboardScreen.style.display = name === 'leaderboard' ? 'flex' : 'none';
    els.gameScreen.style.display = name === 'playing' ? 'flex' : 'none';
    els.gameoverScreen.style.display = name === 'gameover' ? 'flex' : 'none';
    els.victoryScreen.style.display = name === 'victory' ? 'flex' : 'none';

    if (name === 'menu') {
      updateBestLabels();
    }

    if (name === 'leaderboard') {
      populateLeaderboard();
    }
  }

  function updateBestLabels() {
    var usBest = loadHighScoreFor('us');
    els.bestUs.textContent = usBest > 0 ? 'Best: ' + usBest.toLocaleString() : '';

    var worldBest = 0;
    var worldKeys = ['world_easy', 'world_medium', 'world_hard'];
    for (var i = 0; i < worldKeys.length; i++) {
      var s = loadHighScoreFor(worldKeys[i]);
      if (s > worldBest) worldBest = s;
    }
    els.bestWorld.textContent = worldBest > 0 ? 'Best: ' + worldBest.toLocaleString() : '';

    // Show/hide trophy button based on whether any scores exist
    els.btnLeaderboard.style.display = (usBest > 0 || worldBest > 0) ? '' : 'none';
  }

  function populateLeaderboard() {
    var modes = [
      { key: 'us', label: '\uD83C\uDDFA\uD83C\uDDF8 US States' },
      { key: 'world_easy', label: '\uD83C\uDF0D Easy' },
      { key: 'world_medium', label: '\uD83C\uDF0D Medium' },
      { key: 'world_hard', label: '\uD83C\uDF0D Hard' }
    ];
    var html = '';
    var hasAny = false;

    for (var mi = 0; mi < modes.length; mi++) {
      var scores = loadScoresFor(modes[mi].key);
      if (scores.length === 0) {
        var oldScore = loadHighScoreFor(modes[mi].key);
        if (oldScore > 0) {
          scores = [{ score: oldScore, date: '' }];
        }
      }
      if (scores.length > 0) {
        hasAny = true;
        html += '<div class="hs-section">';
        html += '<div class="hs-section-label">' + modes[mi].label + '</div>';
        var top3 = scores.slice(0, 3);
        for (var si = 0; si < top3.length; si++) {
          var s = top3[si];
          html += '<div class="hs-entry">';
          html += '<span class="hs-rank">' + (si + 1) + '.</span>';
          html += '<span class="hs-entry-score">' + s.score.toLocaleString() + '</span>';
          html += '<span class="hs-entry-meta">';
          if (s.date) {
            var d = new Date(s.date);
            if (!isNaN(d.getTime())) {
              html += '<span class="hs-meta-date">' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + '</span>';
            }
          }
          if (s.hints) {
            html += '<span class="hs-meta-badge" title="Hints used">\uD83D\uDCA1</span>';
          }
          html += '</span>';
          html += '</div>';
        }
        html += '</div>';
      }
    }

    if (hasAny) {
      els.leaderboardContent.innerHTML = html;
    } else {
      els.leaderboardContent.innerHTML = '<div class="hs-empty">No scores yet. Play a game!</div>';
    }
  }

  // ==================== GAME START ====================
  function startGame(mode) {
    game.mode = mode || 'us';
    loadHighScore();
    game.state = 'playing';
    game.score = 0;
    game.level = 1;
    game.streak = 0;
    game.bestStreak = 0;
    game.correctCount = 0;
    game.stackHeight = 0;
    game.currentBlock = null;
    var dataset = getDataset();
    game.datasetSize = dataset.length;
    game.answeredSet = {};
    game.missedSet = {};
    game.stackedBlocks = [];
    game.gameStartTime = performance.now();
    game.voiceUsed = false;
    game.totalBlocksSpawned = 0;
    game.totalResponseTime = 0;
    game.hintsEnabled = els.hintsCheckbox.checked;
    game.hintsShownCount = 0;
    game.queue = shuffle(dataset.slice());

    clearPlayArea();
    updateHUD();
    els.container.setAttribute('data-mode', game.mode);
    showScreen('playing');

    els.input.value = '';
    els.input.classList.add('game-active');
    els.input.focus();

    // Apply voice preference for this round
    if (voicePreference && speechSupported && recognition) {
      voiceMode = true;
      game.voiceUsed = true;
      updateMicButtons();
      if (isMobileKeyboard) {
        els.gameScreen.classList.add('voice-mode-active');
        els.input.placeholder = 'Say the capital\u2026';
      }
    }

    startCountdown(function () {
      spawnBlock();
    });
  }

  function startCountdown(callback) {
    var steps = ['3', '2', '1', 'GO!'];
    var idx = 0;
    var el = document.createElement('div');
    el.className = 'countdown';
    els.playArea.appendChild(el);

    function next() {
      if (idx >= steps.length) {
        if (el.parentNode) el.parentNode.removeChild(el);
        callback();
        return;
      }
      el.textContent = steps[idx];
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
      if (steps[idx] === 'GO!') { playGoSound(); } else { playTickSound(); }
      idx++;
      setTimeout(next, idx === steps.length ? 400 : 600);
    }
    next();
  }

  // ==================== BLOCK SPAWNING ====================
  function spawnBlock() {
    if (game.state !== 'playing') return;

    if (game.queue.length === 0) {
      // Re-queue items not yet answered and not missed
      var dataset = getDataset();
      var unanswered = [];
      for (var i = 0; i < dataset.length; i++) {
        if (!game.answeredSet[dataset[i].state] && !game.missedSet[dataset[i].state]) {
          unanswered.push(dataset[i]);
        }
      }
      if (unanswered.length === 0) {
        // All items resolved — win only if none were missed
        if (Object.keys(game.missedSet).length > 0) {
          setTimeout(gameOver, 600);
          return;
        }
        triggerVictory();
        return;
      }
      game.queue = shuffle(unanswered);
    }
    var stateData = game.queue.pop();

    // Skip stale queue items that were missed mid-queue
    if (game.missedSet[stateData.state]) {
      spawnBlock();
      return;
    }

    var playWidth = els.playArea.clientWidth;
    var pad = 8;
    var blockWidth = playWidth - (pad * 2);
    var x = pad;

    var block = {
      state: stateData.state,
      capital: stateData.capital,
      alts: stateData.alts || [],
      x: x,
      y: -BLOCK_HEIGHT - 4,
      spawnY: -BLOCK_HEIGHT - 4,
      width: blockWidth,
      speed: Math.min(getSpeed(), MAX_SPEED),
      element: null,
      spawnTime: performance.now()
    };

    var el = document.createElement('div');
    el.className = 'block falling';
    el.style.width = blockWidth + 'px';
    el.style.left = x + 'px';
    el.style.top = block.y + 'px';

    // Set up hint structure if hints are enabled
    var playHeight = els.playArea.clientHeight;
    var floorY = playHeight - game.stackHeight - BLOCK_HEIGHT;
    var fallDist = floorY - block.y;
    var minDist = isMobileKeyboard ? HINT_MIN_DISTANCE_MOBILE : HINT_MIN_DISTANCE;
    var hintableChars = stateData.capital.replace(/\s/g, '').length;
    block.hintStage = 0;
    block.hintShown = false;
    block.maxHintStage = hintableChars <= 3 ? 2 : 3;
    block.skipHints = !game.hintsEnabled || fallDist < minDist;

    if (game.hintsEnabled) {
      var label = document.createElement('span');
      label.className = 'block-label';
      label.textContent = stateData.state;
      var hint = document.createElement('span');
      hint.className = 'block-hint';
      el.appendChild(label);
      el.appendChild(hint);
    } else {
      el.textContent = stateData.state;
    }

    els.playArea.appendChild(el);
    block.element = el;

    game.currentBlock = block;
    game.totalBlocksSpawned++;
    game.lastTime = performance.now();
    if (game.animFrame) cancelAnimationFrame(game.animFrame);
    game.animFrame = requestAnimationFrame(gameLoop);

    // Brief input lock so player notices the new block
    els.input.value = '';
    els.input.disabled = true;
    els.input.classList.add('locked');
    els.input.placeholder = '\u2026';
    setTimeout(function () {
      if (game.state !== 'playing') return;
      els.input.disabled = false;
      els.input.classList.remove('locked');
      els.input.placeholder = voiceMode ? 'Say the capital\u2026' : 'Type the capital\u2026';
      els.input.focus();
      if (voiceMode) startRecognition();
    }, INPUT_LOCK_MS);
  }

  // ==================== GAME LOOP ====================
  function gameLoop(timestamp) {
    if (game.state !== 'playing' || !game.currentBlock) return;

    var dt = Math.min(timestamp - game.lastTime, 50);
    game.lastTime = timestamp;

    // Pause block descent while speech is processing
    if (!speechProcessing) {
      var block = game.currentBlock;
      block.y += block.speed * dt;
      block.element.style.top = block.y + 'px';

      var playHeight = els.playArea.clientHeight;
      var floorY = playHeight - game.stackHeight - BLOCK_HEIGHT;

      // Progressive hints based on descent progress.
      // Stage 1 starts halfway down; remaining hints are spaced evenly to impact.
      if (!block.skipHints) {
        var totalDist = floorY - block.spawnY;
        if (totalDist > 0) {
          var progress = (block.y - block.spawnY) / totalDist;
          var maxHintStage = block.maxHintStage || 2;
          var remainingProgress = 1 - HINT_STAGE_1_PROGRESS;
          var stage2Progress = HINT_STAGE_1_PROGRESS + (remainingProgress / maxHintStage);
          var stage3Progress = HINT_STAGE_1_PROGRESS + ((remainingProgress * 2) / maxHintStage);
          var newStage = 0;
          if (maxHintStage >= 3 && progress >= stage3Progress) newStage = 3;
          else if (progress >= stage2Progress) newStage = 2;
          else if (progress >= HINT_STAGE_1_PROGRESS) newStage = 1;
          if (newStage !== block.hintStage) {
            block.hintStage = newStage;
            updateBlockHint(block);
          }
        }
      }

      if (block.y >= floorY) {
        block.y = floorY;
        block.element.style.top = floorY + 'px';
        missBlock();
        return;
      }
    }

    game.animFrame = requestAnimationFrame(gameLoop);
  }

  // ==================== INPUT HANDLING ====================
  function handleSubmit() {
    if (game.state !== 'playing' || !game.currentBlock) return;

    var answer = els.input.value.trim();
    if (!answer) return;
    submitCandidates([answer]);
  }

  function norm(s) {
    return s.toLowerCase().replace(/[.\-]+/g, '').replace(/\s+/g, ' ').trim();
  }

  function isCorrect(answer, block) {
    if (norm(answer) === norm(block.capital)) return true;
    for (var i = 0; i < block.alts.length; i++) {
      if (norm(answer) === norm(block.alts[i])) return true;
    }
    return false;
  }

  function damerauLevenshtein(a, b) {
    var lenA = a.length;
    var lenB = b.length;
    var d = [];
    for (var i = 0; i <= lenA; i++) {
      d[i] = [i];
    }
    for (var j = 0; j <= lenB; j++) {
      d[0][j] = j;
    }
    for (var i = 1; i <= lenA; i++) {
      for (var j = 1; j <= lenB; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(
          d[i - 1][j] + 1,       // deletion
          d[i][j - 1] + 1,       // insertion
          d[i - 1][j - 1] + cost // substitution
        );
        // transposition
        if (i > 1 && j > 1 &&
            a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + cost);
        }
      }
    }
    return d[lenA][lenB];
  }

  function isClose(answer, block) {
    var a = norm(answer);
    var candidates = [norm(block.capital)];
    for (var i = 0; i < block.alts.length; i++) {
      candidates.push(norm(block.alts[i]));
    }
    for (var i = 0; i < candidates.length; i++) {
      var target = candidates[i];
      var threshold = Math.max(1, Math.floor(target.length / 5));
      if (damerauLevenshtein(a, target) <= threshold) return true;
    }
    return false;
  }

  // ==================== CORRECT ANSWER ====================
  function correctAnswer() {
    clearSpeechProcessing();
    var block = game.currentBlock;
    game.currentBlock = null;
    cancelAnimationFrame(game.animFrame);

    game.streak++;
    if (game.streak > game.bestStreak) game.bestStreak = game.streak;
    game.correctCount++;
    game.totalResponseTime += performance.now() - block.spawnTime;

    // Track this answer for win condition
    game.answeredSet[block.state] = true;

    var prevLevel = game.level;
    if (game.correctCount % CORRECT_PER_LEVEL === 0) {
      game.level++;
    }

    var levelBonus = game.level * 20;
    var streakBonus = Math.min(game.streak, 20) * 15;
    var timeBonus = block.hintShown ? 0 : getTimeBonus(block);
    if (block.hintShown) game.hintsShownCount++;
    var points = 100 + levelBonus + streakBonus + timeBonus;
    game.score += points;

    // Visual + audio feedback
    playCorrectSound();
    block.element.classList.remove('falling');
    block.element.classList.add('correct');
    block.element.innerHTML = escapeHtml(block.state) + ' <span class="check">\u2713</span>';

    var particleColor = '#00E676';
    spawnParticles(
      block.x + block.width / 2,
      block.y + BLOCK_HEIGHT / 2,
      particleColor
    );
    showPointsPopup(block, points);

    // Disable input immediately (guess stays visible until next spawn)
    els.input.disabled = true;
    els.input.classList.add('locked');
    els.input.placeholder = '\u2026';
    updateHUD();

    if (game.level > prevLevel) {
      showLevelUp();
    }

    // Fade out and remove
    setTimeout(function () {
      if (block.element) block.element.classList.add('fade-out');
      setTimeout(function () {
        if (block.element && block.element.parentNode) {
          block.element.parentNode.removeChild(block.element);
        }
      }, 350);
    }, 450);

    // Check win condition
    if (Object.keys(game.answeredSet).length === game.datasetSize) {
      // All answered! Let correct animation play, then show victory
      setTimeout(function () {
        triggerVictory();
      }, 1200);
      return;
    }

    game.spawnTimer = setTimeout(spawnBlock, SPAWN_DELAY_CORRECT);
  }

  // ==================== WRONG ANSWER ====================
  function wrongAnswer() {
    playWrongSound();
    els.input.classList.add('shake');
    els.input.classList.add('wrong');
    showFeedback('Wrong!', 'error');

    els.input.select();

    setTimeout(function () {
      els.input.classList.remove('shake');
      els.input.classList.remove('wrong');
    }, 450);
  }

  // ==================== CLOSE ANSWER ====================
  function closeAnswer() {
    playCloseSound();
    els.input.classList.add('shake-soft');
    els.input.classList.add('close');
    showFeedback('Almost!', 'close');

    // Don't select-all — keep the text so the user can tweak it
    els.input.focus();
    var len = els.input.value.length;
    if (els.input.setSelectionRange) els.input.setSelectionRange(len, len);

    setTimeout(function () {
      els.input.classList.remove('shake-soft');
      els.input.classList.remove('close');
    }, 450);
  }

  // ==================== MISSED BLOCK ====================
  function missBlock() {
    clearSpeechProcessing();
    var block = game.currentBlock;
    game.currentBlock = null;
    cancelAnimationFrame(game.animFrame);

    game.streak = 0;
    game.missedSet[block.state] = true;

    playMissSound();

    // Stack the missed block
    block.element.classList.remove('falling');
    block.element.classList.add('missed');
    block.element.textContent = block.state;

    // Graduated block color
    var playHeight = els.playArea.clientHeight;
    var maxStack = playHeight - BLOCK_HEIGHT * 2;
    var danger = Math.min(game.stackHeight / maxStack, 1);
    var hue, sat, lit;
    if (game.mode === 'us') {
      hue = 0 - danger * 10;
      sat = 78 - danger * 10;
      lit = 52 - danger * 20;
    } else {
      hue = 25 - danger * 40;
      sat = 80 - danger * 15;
      lit = 55 - danger * 23;
    }
    var c1 = 'hsl(' + hue + ',' + sat + '%,' + lit + '%)';
    var c2 = 'hsl(' + (hue - 8) + ',' + (sat - 3) + '%,' + (lit - 6) + '%)';
    block.element.style.background = 'linear-gradient(135deg,' + c1 + ',' + c2 + ')';

    // Impact bounce
    block.element.classList.add('impact');
    setTimeout(function () {
      block.element.classList.remove('impact');
    }, 400);

    // Escalating screen shake
    var shakeLevel = danger < 0.33 ? 1 : danger < 0.66 ? 1.6 : 2.4;
    els.playArea.style.setProperty('--shake-intensity', shakeLevel);
    els.playArea.classList.remove('play-shake');
    void els.playArea.offsetWidth;
    els.playArea.classList.add('play-shake');
    setTimeout(function () {
      els.playArea.classList.remove('play-shake');
    }, 350);

    // Track in stackedBlocks array
    game.stackedBlocks.push({
      state: block.state,
      capital: block.capital,
      element: block.element
    });

    game.stackHeight += BLOCK_HEIGHT + BLOCK_GAP;

    showCorrectAnswer(block.state, block.capital);

    // Disable input immediately (guess stays visible until next spawn)
    els.input.disabled = true;
    els.input.classList.add('locked');
    els.input.placeholder = '\u2026';
    updateHUD();
    updateDanger();

    // Check game over
    if (game.stackHeight >= maxStack) {
      setTimeout(gameOver, 600);
      return;
    }

    game.spawnTimer = setTimeout(spawnBlock, SPAWN_DELAY_MISS);
  }

  // ==================== VICTORY ====================
  function triggerVictory() {
    game.state = 'victory';
    cancelAnimationFrame(game.animFrame);
    clearTimeout(game.spawnTimer);
    disableVoiceMode();
    els.input.classList.remove('game-active');

    var result = computeFinalScore();
    var isNewHigh = result.finalScore > game.highScore;
    if (isNewHigh) {
      game.highScore = result.finalScore;
    }
    saveScoreCard(result);

    playVictorySound();

    // Gold confetti
    var playWidth = els.playArea.clientWidth;
    var playHeight = els.playArea.clientHeight;
    spawnVictoryParticles(playWidth / 2, playHeight / 2);

    // Populate victory screen
    els.victoryHeading.textContent = 'YOU WIN!';
    els.victoryHeading.className = '';
    els.victorySub.textContent = 'All capitals answered!';
    els.victoryBadge.className = 'victory-badge';
    populateScoreCard('victory', result, isNewHigh);
    els.victoryModeLabel.textContent = getModeName();

    setTimeout(function () {
      showScreen('victory');
    }, 500);
  }

  function getModeName() {
    if (game.mode === 'us') return 'US States';
    if (!game.difficulty) return 'World';
    return 'World \u2013 ' + game.difficulty.charAt(0).toUpperCase() + game.difficulty.slice(1);
  }

  function playVictorySound() {
    if (!game.soundEnabled) return;
    var ctx = ensureAudio();
    var t = ctx.currentTime;
    // Triumphant ascending major chord arpeggio: C5-E5-G5-C6
    [523, 659, 784, 1047].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.18, t + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + i * 0.12);
      osc.stop(t + i * 0.12 + 0.5);
    });
    // Sustained shimmer on final note
    var shimmer = ctx.createOscillator();
    var sGain = ctx.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.value = 1047;
    sGain.gain.setValueAtTime(0.10, t + 0.48);
    sGain.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
    shimmer.connect(sGain);
    sGain.connect(ctx.destination);
    shimmer.start(t + 0.48);
    shimmer.stop(t + 1.4);
  }

  function spawnVictoryParticles(cx, cy) {
    var count = 25;
    var colors = ['#FFD700', '#FFC107', '#FFEB3B', '#FFF176', '#FFFFFF'];
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.className = 'particle victory-particle';
      p.style.background = colors[i % colors.length];
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';

      var angle = (i / count) * Math.PI * 2 + (Math.random() * 0.3);
      var dist = 60 + Math.random() * 120;
      p.style.setProperty('--dx', (Math.cos(angle) * dist) + 'px');
      p.style.setProperty('--dy', (Math.sin(angle) * dist) + 'px');

      els.playArea.appendChild(p);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 1200);
      })(p);
    }
  }

  // ==================== GAME OVER ====================
  function gameOver() {
    playGameOverSound();
    game.state = 'gameover';
    cancelAnimationFrame(game.animFrame);
    clearTimeout(game.spawnTimer);
    disableVoiceMode();
    els.input.classList.remove('game-active');

    var result = computeFinalScore();
    var isNewHigh = result.finalScore > game.highScore;
    if (isNewHigh) {
      game.highScore = result.finalScore;
    }
    saveScoreCard(result);
    populateScoreCard('final', result, isNewHigh);

    setTimeout(function () {
      showScreen('gameover');
    }, 300);
  }

  // ==================== VISUALS ====================
  function updateHUD() {
    els.scoreVal.textContent = game.score;
    els.levelVal.textContent = game.level;
    els.streakVal.textContent = game.streak;

    if (game.streak >= 3) {
      els.streakVal.classList.add('on-fire');
    } else {
      els.streakVal.classList.remove('on-fire');
    }

    // Progress counter
    var answered = Object.keys(game.answeredSet).length;
    els.progressVal.textContent = answered + '/' + game.datasetSize;
  }

  function recalcStackPositions() {
    var playHeight = els.playArea.clientHeight;
    var y = playHeight;

    for (var i = 0; i < game.stackedBlocks.length; i++) {
      var sb = game.stackedBlocks[i];
      y -= BLOCK_HEIGHT;
      sb.element.style.top = y + 'px';
      y -= BLOCK_GAP;
    }

    game.stackHeight = playHeight - y;
    updateDanger();
  }

  function showPointsPopup(block, points) {
    var popup = document.createElement('div');
    popup.className = 'points-popup';
    popup.textContent = '+' + points;
    popup.style.color = '#00E676';
    popup.style.left = (block.x + block.width / 2 - 20) + 'px';
    popup.style.top = (block.y - 8) + 'px';
    els.playArea.appendChild(popup);
    setTimeout(function () {
      if (popup.parentNode) popup.parentNode.removeChild(popup);
    }, 1050);
  }

  function showFeedback(text, type) {
    var fb = document.createElement('div');
    fb.className = 'feedback ' + type;
    fb.textContent = text;
    els.gameScreen.appendChild(fb);
    setTimeout(function () {
      if (fb.parentNode) fb.parentNode.removeChild(fb);
    }, 1700);
  }

  function showCorrectAnswer(stateName, capitalName) {
    var banner = document.createElement('div');
    banner.className = 'answer-reveal';
    banner.innerHTML =
      '<span class="answer-reveal-state">' + escapeHtml(stateName) + '</span>' +
      '<span class="answer-reveal-arrow">\u2192</span>' +
      '<span class="answer-reveal-capital">' + escapeHtml(capitalName) + '</span>';
    els.playArea.appendChild(banner);
    setTimeout(function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
    }, 2200);
  }

  function showLevelUp() {
    playLevelUpSound();
    var el = document.createElement('div');
    el.className = 'level-up-notice';
    el.textContent = 'LEVEL ' + game.level;
    els.playArea.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1400);
  }

  function spawnParticles(cx, cy, color) {
    var count = 10;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.background = color;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';

      var angle = (i / count) * Math.PI * 2;
      var dist = 25 + Math.random() * 45;
      p.style.setProperty('--dx', (Math.cos(angle) * dist) + 'px');
      p.style.setProperty('--dy', (Math.sin(angle) * dist) + 'px');

      els.playArea.appendChild(p);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 650);
      })(p);
    }
  }

  function updateDanger() {
    var playHeight = els.playArea.clientHeight;
    var maxStack = playHeight - BLOCK_HEIGHT * 2;
    var danger = game.stackHeight / maxStack;
    els.dangerOverlay.style.opacity = Math.max(0, (danger - 0.25) * 1.4);

    // Pulsing danger border
    var pa = els.playArea;
    if (danger < 0.2) {
      pa.style.setProperty('--glow-opacity', '0');
    } else {
      var intensity = Math.min((danger - 0.2) * 1.8, 1);
      pa.style.setProperty('--glow-opacity', '1');
      pa.style.setProperty('--glow-intensity', intensity.toFixed(2));
      var speed = danger < 0.4 ? '2.5s' : danger < 0.6 ? '1.8s' : danger < 0.8 ? '1.2s' : '0.7s';
      pa.style.setProperty('--pulse-speed', speed);
    }
  }

  function clearPlayArea() {
    var children = els.playArea.children;
    var toRemove = [];
    for (var i = 0; i < children.length; i++) {
      if (children[i].id !== 'danger-overlay') {
        toRemove.push(children[i]);
      }
    }
    for (var j = 0; j < toRemove.length; j++) {
      toRemove[j].parentNode.removeChild(toRemove[j]);
    }
    els.dangerOverlay.style.opacity = 0;
    // Reset danger border
    els.playArea.style.setProperty('--glow-opacity', '0');
    els.playArea.style.setProperty('--glow-intensity', '0');
    els.playArea.style.setProperty('--shake-intensity', '1');
  }

  // ==================== QUIT ====================
  function showQuitConfirm() {
    if (game.state !== 'playing') return;
    els.quitConfirm.classList.add('visible');
    els.quitBtn.style.display = 'none';
  }

  function cancelQuit() {
    els.quitConfirm.classList.remove('visible');
    els.quitBtn.style.display = 'flex';
    els.input.focus();
  }

  function confirmQuit() {
    els.quitConfirm.classList.remove('visible');
    els.quitBtn.style.display = 'flex';

    game.state = 'gameover';
    cancelAnimationFrame(game.animFrame);
    clearTimeout(game.spawnTimer);
    disableVoiceMode();
    els.input.classList.remove('game-active');

    var result = computeFinalScore();
    var isNewHigh = result.finalScore > game.highScore;
    if (isNewHigh) {
      game.highScore = result.finalScore;
    }
    saveScoreCard(result);
    populateScoreCard('final', result, isNewHigh);

    showScreen('gameover');
  }

  // ==================== HELPERS ====================
  function getSpeed() {
    var s = SPEED_SETTINGS[game.speed] || SPEED_SETTINGS.normal;
    var speed = s.base + (game.level - 1) * s.increment;
    if (isMobileKeyboard) speed *= 0.7;
    return Math.min(speed, MAX_SPEED);
  }

  function getTimeBonus(block) {
    var playHeight = els.playArea.clientHeight;
    var totalDist = playHeight - game.stackHeight;
    var traveled = block.y + BLOCK_HEIGHT;
    var ratio = traveled / totalDist;
    if (ratio < 0.25) return 100;
    if (ratio < 0.5) return 50;
    return 0;
  }

  function computeFinalScore() {
    var finalScore = game.score;
    var duration = Math.round((performance.now() - game.gameStartTime) / 1000);
    var accuracy = game.totalBlocksSpawned > 0
      ? Math.round((game.correctCount / game.totalBlocksSpawned) * 100)
      : 0;
    var avgResponseTime = game.correctCount > 0
      ? Math.round(game.totalResponseTime / game.correctCount)
      : 0;

    return {
      finalScore: finalScore,
      rawScore: finalScore,
      speed: game.speed,
      voiceUsed: game.voiceUsed,
      mobile: isMobileKeyboard,
      accuracy: accuracy,
      bestStreak: game.bestStreak,
      avgResponseTime: avgResponseTime,
      duration: duration,
      correctCount: game.correctCount,
      totalBlocksSpawned: game.totalBlocksSpawned,
      date: new Date().toISOString(),
      prevHighScore: game.highScore,
      hintsEnabled: game.hintsEnabled,
      hintsShownCount: game.hintsShownCount
    };
  }

  // ==================== SCORE CARD HELPERS ====================
  function formatDuration(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function formatMultiplierLine() {
    return '';
  }

  function renderBadges(result) {
    var parts = [];
    parts.push(result.mobile ? '\uD83D\uDCF1 Mobile' : '\uD83D\uDDA5\uFE0F Desktop');
    if (result.hintsEnabled) parts.push('\uD83D\uDCA1 Hints');
    return '<span class="scorecard-badge-text">' + parts.join(' \u00b7 ') + '</span>';
  }

  function getNudge(result) {
    if (result.accuracy > 90 && result.speed !== 'fast') {
      return 'Amazing accuracy! Try Fast speed for more of a challenge.';
    }
    var prevHigh = result.prevHighScore;
    if (prevHigh > 0 && result.finalScore < prevHigh) {
      var diff = prevHigh - result.finalScore;
      var threshold = Math.round(prevHigh * 0.15);
      if (diff <= threshold) {
        return 'So close! Only ' + diff.toLocaleString() + ' points from your personal best!';
      }
    }
    return 'Keep practicing to improve your score!';
  }

  function populateScoreCard(prefix, result, isNewHigh) {
    var elScore = prefix === 'final' ? els.finalScore : els.victoryScore;
    var elCorrect = prefix === 'final' ? els.finalCorrect : els.victoryCorrect;
    var elStreak = prefix === 'final' ? els.finalStreak : els.victoryStreak;
    var elAvgSpeed = prefix === 'final' ? els.finalAvgSpeed : els.victoryAvgSpeed;
    var elDuration = prefix === 'final' ? els.finalDuration : els.victoryDuration;
    var elHigh = prefix === 'final' ? els.finalHigh : els.victoryHigh;
    var elBadges = prefix === 'final' ? els.finalBadges : els.victoryBadges;
    var elNudge = prefix === 'final' ? els.finalNudge : els.victoryNudge;
    var elNewHigh = prefix === 'final' ? els.newHigh : els.victoryNewHigh;

    elScore.textContent = result.finalScore.toLocaleString();
    elCorrect.textContent = result.correctCount + '/' + result.totalBlocksSpawned +
      ' (' + result.accuracy + '%)';
    elStreak.textContent = result.bestStreak;
    elAvgSpeed.textContent = result.correctCount > 0
      ? (result.avgResponseTime / 1000).toFixed(1) + 's' : '--';
    elDuration.textContent = formatDuration(result.duration);
    elHigh.textContent = game.highScore.toLocaleString();
    elNewHigh.style.display = isNewHigh ? 'block' : 'none';

    elBadges.innerHTML = renderBadges(result);
    elNudge.textContent = getNudge(result);
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function loadScores(key) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* silent */ }
    return [];
  }

  function loadScoresFor(mode) {
    return loadScores('cc_scores_' + mode);
  }

  function saveScoreCard(result) {
    if (result.finalScore <= 0) return;
    var key = scoresKey();
    var scores = loadScores(key);
    scores.push({
      score: result.finalScore,
      rawScore: result.rawScore,
      speed: result.speed,
      voice: result.voiceUsed,
      mobile: result.mobile,
      accuracy: result.accuracy,
      bestStreak: result.bestStreak,
      avgResponseTime: result.avgResponseTime,
      duration: result.duration,
      date: result.date,
      hints: result.hintsEnabled || false
    });
    scores.sort(function (a, b) { return b.score - a.score; });
    scores = scores.slice(0, 5);
    try {
      localStorage.setItem(key, JSON.stringify(scores));
      localStorage.setItem(highScoreKey(), String(scores[0].score));
    } catch (e) { /* silent */ }
    game.highScore = scores[0].score;
  }

  function loadHighScoreFor(mode) {
    try {
      var scores = loadScores('cc_scores_' + mode);
      if (scores.length > 0) return scores[0].score;
      return parseInt(localStorage.getItem('cc_highScore_' + mode), 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function loadHighScore() {
    var scores = loadScores(scoresKey());
    if (scores.length > 0) {
      game.highScore = scores[0].score;
    } else {
      try {
        game.highScore = parseInt(localStorage.getItem(highScoreKey()), 10) || 0;
      } catch (e) {
        game.highScore = 0;
      }
    }
  }

  function saveHighScore() {
    try {
      localStorage.setItem(highScoreKey(), String(game.highScore));
    } catch (e) { /* silent */ }
  }

  // ==================== BOOT ====================
  document.addEventListener('DOMContentLoaded', init);
})();
