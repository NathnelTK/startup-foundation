/**
 * Founder Arena AI - Main Application Controller (Upgraded Feature Version)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Preset ideas database
    const PRESETS = {
        "1": {
            name: "ShambaPay",
            sector: "Agritech",
            market: "Kenya",
            stage: "Seed",
            skills: ["Technical (Coding)", "Sales & Marketing", "Industry Expert"],
            pitch: "We are building a smart, SMS-driven B2B marketplace supply chain linking smallholder maize farmers in western Kenya directly to wholesale off-takers in Nairobi. By removing 3 layers of middlemen, we increase farmer income by 40% and secure crop quality. We leverage M-Pesa for instant micro-payouts and offer input credit underwritten by historical crop yield data."
        },
        "2": {
            name: "KioskBNPL",
            sector: "Fintech",
            market: "Ethiopia",
            stage: "Pre-Seed",
            skills: ["Technical (Coding)", "Finance & Operations"],
            pitch: "An API-driven Buy Now Pay Later credit system built directly for informal neighborhood shopkeepers ('kiosks') in Addis Ababa. We integrate directly with local merchant supply terminals and leverage Telebirr wallet transaction logs. This allows shop owners to restock inventory with 14-day zero-interest credit, bypassing traditional bank collateral constraints entirely."
        },
        "3": {
            name: "EcoGrid Lagos",
            sector: "Cleantech & Energy",
            market: "Nigeria",
            stage: "Ideation",
            skills: ["Technical (Coding)"],
            pitch: "We extract spent lithium-ion battery cells from scrap laptops and electronics discarded in Lagos electronic markets, repurposing them into low-cost, smart-metered rural battery charging stations. Rural kiosks lease these swap-ready battery packs on a pay-as-you-go subscription to power local solar lighting and refrigeration, avoiding high diesel generator costs."
        },
        "4": {
            name: "HeliRx Rwanda",
            sector: "Logistics & Mobility",
            market: "Rwanda",
            stage: "Series A+",
            skills: ["Technical (Coding)", "Design/UI/UX", "Sales & Marketing", "Finance & Operations", "Product Management", "Industry Expert"],
            pitch: "We operate a networks of autonomous, solar-powered medical delivery drones across Rwanda and East Africa. Partnering directly with rural public hospitals, we transport blood plasma, essential vaccines, and life-saving diagnostics to mountain clinics within 15 minutes, cutting transit times from hours and reducing transport costs by 60% compared to traditional 4x4 trucks."
        }
    };

    const LOADING_WITTY_STATEMENTS = [
        "Summoning the accelerator panel...",
        "Checking if your business is just an expensive Excel sheet...",
        "Consulting the Silicon Savannah tech oracle...",
        "Laughing at your 5-year hockey-stick financial projections...",
        "Calculating if this could have been a simple WhatsApp group...",
        "Analyzing Central Bank licensing roadblocks...",
        "Reviewing unit economics (and looking for actual revenue)...",
        "Polishing the roast burner for your valuation..."
    ];

    // Core Tab Navigation Elements
    const navPitchBtn = document.getElementById('nav-pitch-btn');
    const navBattleBtn = document.getElementById('nav-battle-btn');
    const navVaultBtn = document.getElementById('nav-vault-btn');
    const vaultCountBadge = document.getElementById('vault-count');

    const viewPitchArena = document.getElementById('view-pitch-arena');
    const viewBattleArena = document.getElementById('view-battle-arena');
    const viewIdeaVault = document.getElementById('view-idea-vault');

    // Pitch Pit DOM Elements
    const pitchForm = document.getElementById('pitch-form');
    const startupNameInput = document.getElementById('startup-name');
    const startupSectorInput = document.getElementById('startup-sector');
    const startupMarketInput = document.getElementById('startup-market');
    const startupStageInput = document.getElementById('startup-stage');
    const startupPitchInput = document.getElementById('startup-pitch');
    const charCounter = document.getElementById('char-counter');
    
    // API configurations
    const toggleApiBtn = document.getElementById('toggle-api-btn');
    const apiDrawer = document.getElementById('api-drawer');
    const closeApiBtn = document.getElementById('close-api-btn');
    const geminiApiKeyInput = document.getElementById('gemini-api-key');
    const togglePasswordVisibility = document.getElementById('toggle-password-visibility');
    const saveApiBtn = document.getElementById('save-api-btn');
    const clearApiBtn = document.getElementById('clear-api-btn');

    // Section wrappers
    const pitchPitSection = document.getElementById('pitch-pit-section');
    const judgingArenaSection = document.getElementById('judging-arena-section');
    const resultsArenaSection = document.getElementById('results-arena-section');

    // Similarity Alert
    const similarityAlert = document.getElementById('similarity-alert');
    const similarityAlertTitle = document.getElementById('similarity-alert-title');
    const similarityAlertDesc = document.getElementById('similarity-alert-desc');

    // Loading Text elements
    const loadingSubtitle = document.getElementById('loading-subtitle');
    const loadingWitticisms = document.getElementById('loading-witticisms');

    // Results elements
    const resTagCategory = document.getElementById('res-tag-category');
    const resStartupName = document.getElementById('res-startup-name');
    const resStartupSubline = document.getElementById('res-startup-subline');
    const resRoast = document.getElementById('res-roast');
    const resMarketPotential = document.getElementById('res-market-potential');
    const resMonetization = document.getElementById('res-monetization');
    const resRisks = document.getElementById('res-risks');
    const resSuggestions = document.getElementById('res-suggestions');
    const resExpansionGrid = document.getElementById('res-expansion-grid');
    const resScoreFinal = document.getElementById('res-score-final');
    const resScoreFunding = document.getElementById('res-score-funding');
    const resDnaContainer = document.getElementById('res-dna-container');
    const resInvestorOpinion = document.getElementById('res-investor-opinion');
    const resFinalAdvice = document.getElementById('res-final-advice');

    // New Upgraded Results elements
    const resRoadmap = document.getElementById('res-roadmap');
    const resGapSaturated = document.getElementById('res-gap-saturated');
    const resGapUntapped = document.getElementById('res-gap-untapped');
    const resConfidenceContainer = document.getElementById('res-confidence-container');
    const resMissingSkills = document.getElementById('res-missing-skills');
    
    // Q&A simulator elements
    const resQaHistory = document.getElementById('res-qa-history');
    const qaAnswerInput = document.getElementById('qa-answer-input');
    const qaSubmitBtn = document.getElementById('qa-submit-btn');

    // Ecosystem community ratings
    const resCommunityScore = document.getElementById('res-community-score');
    const resCommunityVotes = document.getElementById('res-community-votes');
    const resCommunityComments = document.getElementById('res-community-comments');
    const shareSessionBtn = document.getElementById('share-session-btn');

    // Global buttons
    const refinePitchBtn = document.getElementById('refine-pitch-btn');
    const exportPdfBtn = document.getElementById('export-pdf-btn');

    // Battle Arena elements
    const battleIdeaASelect = document.getElementById('battle-idea-a');
    const battleIdeaBSelect = document.getElementById('battle-idea-b');
    const simulateBattleBtn = document.getElementById('simulate-battle-btn');
    const battleLoadingSection = document.getElementById('battle-loading');
    const battleResultsSection = document.getElementById('battle-results');
    const battleMetricsBars = document.getElementById('battle-metrics-bars');
    const battleWinnerName = document.getElementById('battle-winner-name');
    const battleWinnerRoast = document.getElementById('battle-winner-roast');
    const battleWinnerBreakdown = document.getElementById('battle-winner-breakdown');

    // Vault elements
    const vaultGrid = document.getElementById('vault-grid');
    const vaultEmptyState = document.getElementById('vault-empty-state');
    const vaultCategoryFilters = document.getElementById('vault-category-filters');
    const vaultGoPitchBtn = document.getElementById('vault-go-pitch-btn');

    // ----------------------------------------------------
    // SUPABASE & SOCIAL SHARING STATE
    // ----------------------------------------------------
    const SUPABASE_URL = ""; // (Optional) Enter your Supabase Project URL
    const SUPABASE_ANON_KEY = ""; // (Optional) Enter your Supabase Anon Key

    let supabase = null;
    if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        try {
            supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            console.log("Supabase successfully initialized.");
        } catch (err) {
            console.error("Supabase failed to initialize:", err);
        }
    }

    // LocalStorage key for social directory fallback
    const FEED_STORAGE_KEY = 'ph_landing_public_feed';

    // State Variables
    let savedApiKey = localStorage.getItem('gemini_api_key') || '';
    let currentEvaluation = null; // Stores current result object
    let currentPitchData = null;  // Stores current raw input
    let currentQuestion = "";    // Active VC Q&A question
    let activeTab = 'pitch';      // 'pitch' | 'battle' | 'vault'
    let currentUser = null;       // Active logged-in user

    // Load API configuration status on start
    if (savedApiKey) {
        geminiApiKeyInput.value = savedApiKey;
        toggleApiBtn.classList.add('border-green');
    }

    // Refresh Vault counts
    updateVaultCountBadge();

    // ----------------------------------------------------
    // AUTHENTICATION & GATEWAY LOGIC
    // ----------------------------------------------------
    const authForm = document.getElementById('auth-form');
    const authEmail = document.getElementById('auth-email');
    const authPassword = document.getElementById('auth-password');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const authToggleMode = document.getElementById('auth-toggle-mode');
    const authGuestBtn = document.getElementById('auth-guest-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const landingPageView = document.getElementById('landing-page');
    const authenticatedAppView = document.getElementById('authenticated-app');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');

    let authMode = 'login'; // 'login' | 'signup'

    // Update app view state depending on auth status
    function setAuthState(user) {
        currentUser = user;
        if (user) {
            landingPageView.classList.remove('view-active');
            landingPageView.classList.add('hidden');
            authenticatedAppView.classList.remove('hidden');
            authenticatedAppView.classList.add('view-active');
            // If the user logs in, default back to Pitch Tab
            switchTab('pitch');
        } else {
            authenticatedAppView.classList.remove('view-active');
            authenticatedAppView.classList.add('hidden');
            landingPageView.classList.remove('hidden');
            landingPageView.classList.add('view-active');
            renderPHFeed(); // Re-render feed on landing page
        }
    }

    // Toggle Sign In / Sign Up modes
    if (authToggleMode) {
        authToggleMode.addEventListener('click', (e) => {
            e.preventDefault();
            if (authMode === 'login') {
                authMode = 'signup';
                authTitle.textContent = "Create New Account";
                authSubtitle.textContent = "Sign up with email and password to start publishing and upvoting pitches.";
                authSubmitBtn.querySelector('span').textContent = "Create Account";
                authToggleMode.textContent = "Already have an account? Sign In";
            } else {
                authMode = 'login';
                authTitle.textContent = "Access Founder Arena";
                authSubtitle.textContent = "Sign in to deploy, upvote, and track startup evaluations.";
                authSubmitBtn.querySelector('span').textContent = "Sign In";
                authToggleMode.textContent = "Switch to New Account Sign Up";
            }
        });
    }

    // Submit Auth Form (Supabase with Guest Fallback)
    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = authEmail.value.trim();
            const password = authPassword.value;

            if (supabase) {
                try {
                    authSubmitBtn.disabled = true;
                    authSubmitBtn.querySelector('span').textContent = "Connecting to Supabase...";
                    
                    if (authMode === 'signup') {
                        const { data, error } = await supabase.auth.signUp({ email, password });
                        if (error) throw error;
                        alert("Sign up successful! Please check your email for verification link (or sign in if auto-confirmed).");
                        authMode = 'login';
                        authToggleMode.click();
                    } else {
                        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
                        if (error) throw error;
                        setAuthState(data.user);
                    }
                } catch (err) {
                    alert("Auth error: " + err.message);
                } finally {
                    authSubmitBtn.disabled = false;
                    authSubmitBtn.querySelector('span').textContent = authMode === 'signup' ? "Create Account" : "Sign In";
                }
            } else {
                // Supabase credentials not provided -> Local Auth Mock
                alert(`Supabase Credentials not set. Logging in locally in Guest mode with account: ${email}`);
                setAuthState({ email, id: 'guest_' + Date.now() });
            }
        });
    }

    // Guest Mode Button click
    if (authGuestBtn) {
        authGuestBtn.addEventListener('click', () => {
            setAuthState({ email: 'guest@founderarena.ai', id: 'guest_mode' });
        });
    }

    // Logout Action
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            if (supabase) {
                await supabase.auth.signOut();
            }
            setAuthState(null);
        });
    }

    // ----------------------------------------------------
    // PRODUCT HUNT DIRECTORY & SOCIAL ENGINE
    // ----------------------------------------------------
    // Load and seed initial public items if feed is empty
    function getPublicFeed() {
        let feed = localStorage.getItem(FEED_STORAGE_KEY);
        if (!feed) {
            // Seed feed with presets as initial directory products so it looks alive!
            const seed = [
                {
                    id: 'seed-1',
                    name: PRESETS["1"].name,
                    sector: PRESETS["1"].sector,
                    market: PRESETS["1"].market,
                    stage: PRESETS["1"].stage,
                    pitch: PRESETS["1"].pitch,
                    upvotes: 84,
                    score: 82,
                    comments: [
                        { author: "VentureAssociate", text: "Brilliant maize pricing model. Direct-to-farm credit cuts out predatory brokers." },
                        { author: "KenyaTechBuilder", text: "SMS-money routing has been proven. How is fuel transport indexed?" }
                    ]
                },
                {
                    id: 'seed-2',
                    name: PRESETS["2"].name,
                    sector: PRESETS["2"].sector,
                    market: PRESETS["2"].market,
                    stage: PRESETS["2"].stage,
                    pitch: PRESETS["2"].pitch,
                    upvotes: 56,
                    score: 75,
                    comments: [
                        { author: "AddisShopkeeper", text: "Telebirr is highly dominant. Micro-restocking on 14-day terms will fly." }
                    ]
                },
                {
                    id: 'seed-3',
                    name: PRESETS["3"].name,
                    sector: PRESETS["3"].sector,
                    market: PRESETS["3"].market,
                    stage: PRESETS["3"].stage,
                    pitch: PRESETS["3"].pitch,
                    upvotes: 42,
                    score: 69,
                    comments: []
                }
            ];
            localStorage.setItem(FEED_STORAGE_KEY, JSON.stringify(seed));
            return seed;
        }
        return JSON.parse(feed);
    }

    // Save public feed list to store
    function savePublicFeed(feed) {
        localStorage.setItem(FEED_STORAGE_KEY, JSON.stringify(feed));
    }

    // Render landing page Product Hunt feed list
    async function renderPHFeed() {
        const feedListContainer = document.getElementById('ph-feed-list');
        const feedEmptyContainer = document.getElementById('ph-feed-empty');
        if (!feedListContainer) return;

        let feed = [];
        if (supabase) {
            try {
                // Fetch public directory ideas from Supabase table if configured
                const { data, error } = await supabase.from('ideas').select('*').order('upvotes', { ascending: false });
                if (error) throw error;
                feed = data || [];
            } catch (err) {
                console.error("Supabase ideas fetch error, using LocalStorage:", err);
                feed = getPublicFeed();
            }
        } else {
            feed = getPublicFeed();
        }

        // Sort feed by upvotes
        feed.sort((a, b) => b.upvotes - a.upvotes);

        if (feed.length === 0) {
            feedEmptyContainer.style.display = 'block';
            feedListContainer.innerHTML = '';
            return;
        }

        feedEmptyContainer.style.display = 'none';
        feedListContainer.innerHTML = '';

        feed.forEach(item => {
            const upvotesCount = item.upvotes || 0;
            const commentsList = item.comments || [];
            const isUpvoted = localStorage.getItem('upvoted_' + item.id) === 'true';

            const itemNode = document.createElement('div');
            itemNode.className = 'ph-feed-item';
            itemNode.innerHTML = `
                <div class="ph-upvote-column">
                    <button class="ph-upvote-btn ${isUpvoted ? 'upvoted' : ''}" data-id="${item.id}">
                        <span>▲</span>
                        <span class="upvote-count">${upvotesCount}</span>
                    </button>
                </div>
                <div class="ph-feed-body">
                    <div class="ph-feed-item-header">
                        <h4 class="ph-feed-item-title">${item.name}</h4>
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <span class="ph-meta-badge">${item.sector}</span>
                            <span class="ph-meta-badge ph-meta-score">★ Score: ${item.score || 70}</span>
                        </div>
                    </div>
                    <p class="ph-feed-item-desc">"${item.pitch.substring(0, 150)}..."</p>
                    <div class="ph-feed-item-meta">
                        <span>Target: ${item.market}</span>
                        <span>•</span>
                        <span>Stage: ${item.stage}</span>
                    </div>

                    <div class="ph-feed-item-actions">
                        <button class="ph-action-link btn-comments-toggle" data-target="comments-${item.id}">
                            💬 Reviews (${commentsList.length})
                        </button>
                        <button class="ph-action-link btn-quick-load" data-id="${item.id}">
                            ⚡ Load as Template
                        </button>
                    </div>

                    <!-- Expandable Comments Box -->
                    <div id="comments-${item.id}" class="ph-comments-section hidden">
                        <div class="ph-comments-list">
                            ${commentsList.map(c => `
                                <div class="ph-comment-item">
                                    <div class="ph-comment-item-header">
                                        <span>@${c.author}</span>
                                        <span>Verified Peer</span>
                                    </div>
                                    <p class="ph-comment-text">${c.text}</p>
                                </div>
                            `).join('')}
                            ${commentsList.length === 0 ? '<p class="text-secondary" style="font-size: 0.8rem;">No peer reviews yet. Be the first to review!</p>' : ''}
                        </div>
                        <form class="ph-comment-form" data-id="${item.id}">
                            <input type="text" placeholder="Write a constructive peer review..." class="ph-comment-input" required>
                            <button type="submit" class="btn ph-comment-btn">Submit</button>
                        </form>
                    </div>
                </div>
            `;
            feedListContainer.appendChild(itemNode);
        });

        // Event listener for Upvoting
        feedListContainer.querySelectorAll('.ph-upvote-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const ideaId = btn.getAttribute('data-id');
                processUpvote(ideaId, btn);
            });
        });

        // Event listener for Comments toggles
        feedListContainer.querySelectorAll('.btn-comments-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-target');
                const panel = document.getElementById(targetId);
                panel.classList.toggle('hidden');
            });
        });

        // Event listener for loading template and going to dashboard
        feedListContainer.querySelectorAll('.btn-quick-load').forEach(btn => {
            btn.addEventListener('click', () => {
                const ideaId = btn.getAttribute('data-id');
                const matched = feed.find(i => i.id === ideaId);
                if (matched) {
                    startupNameInput.value = matched.name;
                    startupSectorInput.value = matched.sector;
                    startupMarketInput.value = matched.market;
                    startupStageInput.value = matched.stage;
                    startupPitchInput.value = matched.pitch;
                    startupPitchInput.dispatchEvent(new Event('input'));
                    // Prompt Guest Mode session to skip auth gate
                    setAuthState({ email: 'guest@founderarena.ai', id: 'guest_mode' });
                }
            });
        });

        // Event listener for submitting comments
        feedListContainer.querySelectorAll('.ph-comment-form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const ideaId = form.getAttribute('data-id');
                const input = form.querySelector('.ph-comment-input');
                const text = input.value.trim();
                if (text) {
                    processComment(ideaId, text);
                    input.value = '';
                }
            });
        });
    }

    // Upvote logic
    async function processUpvote(ideaId, btn) {
        const isUpvoted = localStorage.getItem('upvoted_' + ideaId) === 'true';
        const change = isUpvoted ? -1 : 1;

        if (supabase) {
            try {
                // DB Upvote query
                const { data, error } = await supabase.rpc('increment_upvotes', { idea_id: ideaId, amount: change });
                if (error) throw error;
            } catch (err) {
                console.error("Supabase RPC failed, scaling locally:", err);
                fallbackLocalUpvote(ideaId, change);
            }
        } else {
            fallbackLocalUpvote(ideaId, change);
        }

        // Toggle vote states
        if (isUpvoted) {
            localStorage.removeItem('upvoted_' + ideaId);
            btn.classList.remove('upvoted');
        } else {
            localStorage.setItem('upvoted_' + ideaId, 'true');
            btn.classList.add('upvoted');
        }

        // Refresh list
        renderPHFeed();
    }

    function fallbackLocalUpvote(ideaId, change) {
        const feed = getPublicFeed();
        const matched = feed.find(i => i.id === ideaId);
        if (matched) {
            matched.upvotes = Math.max(0, (matched.upvotes || 0) + change);
            savePublicFeed(feed);
        }
    }

    // Comment submissions logic
    async function processComment(ideaId, text) {
        const author = currentUser ? currentUser.email.split('@')[0] : 'AnonymousPeer';
        const newComment = { author, text, created_at: new Date().toISOString() };

        if (supabase) {
            try {
                const { error } = await supabase.from('comments').insert({ idea_id: ideaId, author, text });
                if (error) throw error;
            } catch (err) {
                console.error("Supabase comments insert failed, fall back to local:", err);
                fallbackLocalComment(ideaId, newComment);
            }
        } else {
            fallbackLocalComment(ideaId, newComment);
        }

        renderPHFeed();
    }

    function fallbackLocalComment(ideaId, comment) {
        const feed = getPublicFeed();
        const matched = feed.find(i => i.id === ideaId);
        if (matched) {
            if (!matched.comments) matched.comments = [];
            matched.comments.push(comment);
            savePublicFeed(feed);
        }
    }

    // Trigger initial landing feed render on start
    renderPHFeed();
    // Default initial auth view checked on start
    setAuthState(null);

    // ----------------------------------------------------
    // TAB NAVIGATION VIEW SWAPPER
    // ----------------------------------------------------
    function switchTab(tabId) {
        activeTab = tabId;
        
        // Update Tab active classes
        navPitchBtn.classList.remove('active');
        navBattleBtn.classList.remove('active');
        navVaultBtn.classList.remove('active');

        viewPitchArena.classList.add('hidden');
        viewBattleArena.classList.add('hidden');
        viewIdeaVault.classList.add('hidden');

        if (tabId === 'pitch') {
            navPitchBtn.classList.add('active');
            viewPitchArena.classList.remove('hidden');
        } else if (tabId === 'battle') {
            navBattleBtn.classList.add('active');
            viewBattleArena.classList.remove('hidden');
            populateBattleSelectors();
        } else if (tabId === 'vault') {
            navVaultBtn.classList.add('active');
            viewIdeaVault.classList.remove('hidden');
            renderVaultGrid();
        }
    }

    navPitchBtn.addEventListener('click', () => switchTab('pitch'));
    navBattleBtn.addEventListener('click', () => switchTab('battle'));
    navVaultBtn.addEventListener('click', () => switchTab('vault'));
    vaultGoPitchBtn.addEventListener('click', () => switchTab('pitch'));

    // ----------------------------------------------------
    // PITCH COCKPIT CONTROLLER & ADVANCED INTEGRATIONS
    // ----------------------------------------------------
    // Unit Economics Toggle
    const toggleEconomicsLbl = document.getElementById('toggle-economics-lbl');
    const economicsFields = document.getElementById('economics-fields');
    const economicsIndicator = document.getElementById('economics-indicator');
    
    if (toggleEconomicsLbl) {
        toggleEconomicsLbl.addEventListener('click', () => {
            const isHidden = economicsFields.classList.toggle('hidden');
            economicsIndicator.textContent = isHidden ? 'Show +' : 'Hide -';
        });
    }

    // Voice Pitch Dictation via Web Speech API
    const voicePitchBtn = document.getElementById('voice-pitch-btn');
    const voiceBtnText = document.getElementById('voice-btn-text');
    let recognition = null;
    let isListening = false;

    if (window.SpeechRecognition || window.webkitSpeechRecognition) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            isListening = true;
            voiceBtnText.textContent = "Listening...";
            voicePitchBtn.style.background = "rgba(239, 68, 68, 0.2)";
            voicePitchBtn.style.borderColor = "var(--color-red)";
        };

        recognition.onend = () => {
            isListening = false;
            voiceBtnText.textContent = "Voice Dictate";
            voicePitchBtn.style.background = "";
            voicePitchBtn.style.borderColor = "";
        };

        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }

            if (finalTranscript) {
                const space = startupPitchInput.value ? ' ' : '';
                startupPitchInput.value += space + finalTranscript;
                startupPitchInput.dispatchEvent(new Event('input'));
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);
            alert("Voice Dictation encountered an error: " + event.error);
            recognition.stop();
        };

        if (voicePitchBtn) {
            voicePitchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (isListening) {
                    recognition.stop();
                } else {
                    recognition.start();
                }
            });
        }
    } else {
        if (voicePitchBtn) {
            voicePitchBtn.title = "Speech Recognition not supported in this browser.";
            voicePitchBtn.style.opacity = "0.5";
            voicePitchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                alert("Voice Dictation (Web Speech API) is not supported in your browser. Please try Chrome, Edge, or Safari.");
            });
        }
    }

    startupPitchInput.addEventListener('input', () => {
        const length = startupPitchInput.value.length;
        charCounter.textContent = `${length} / 1000 characters`;
        charCounter.style.color = length > 1000 ? 'var(--color-red)' : 'var(--text-muted)';
    });

    // Preset concept injector click handler
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const presetId = btn.getAttribute('data-preset');
            const data = PRESETS[presetId];
            if (data) {
                startupNameInput.value = data.name;
                startupSectorInput.value = data.sector;
                startupMarketInput.value = data.market;
                startupStageInput.value = data.stage;
                startupPitchInput.value = data.pitch;
                
                // Set checkboxes
                document.querySelectorAll('input[name="team-skills"]').forEach(cb => {
                    cb.checked = data.skills.includes(cb.value);
                });

                startupPitchInput.dispatchEvent(new Event('input'));
                pitchPitSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // API key Drawer controls
    toggleApiBtn.addEventListener('click', () => {
        apiDrawer.classList.toggle('hidden');
    });
    closeApiBtn.addEventListener('click', () => {
        apiDrawer.classList.add('hidden');
    });

    togglePasswordVisibility.addEventListener('click', () => {
        const type = geminiApiKeyInput.getAttribute('type') === 'password' ? 'text' : 'password';
        geminiApiKeyInput.setAttribute('type', type);
        // Password visibility toggle updated via SVG in HTML
    });

    saveApiBtn.addEventListener('click', () => {
        const key = geminiApiKeyInput.value.trim();
        if (key) {
            localStorage.setItem('gemini_api_key', key);
            savedApiKey = key;
            toggleApiBtn.classList.add('border-green');
            alert("API Configuration updated successfully.");
            apiDrawer.classList.add('hidden');
        } else {
            alert("Please enter a valid API key.");
        }
    });

    clearApiBtn.addEventListener('click', () => {
        localStorage.removeItem('gemini_api_key');
        savedApiKey = '';
        geminiApiKeyInput.value = '';
        toggleApiBtn.classList.remove('border-green');
        alert("API Configuration cleared. Reverting to local heuristics.");
        apiDrawer.classList.add('hidden');
    });

    // ----------------------------------------------------
    // CORE EVALUATION LIFECYCLE
    // ----------------------------------------------------
    pitchForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!pitchForm.checkValidity()) {
            alert("Please fill out all pitch form inputs.");
            return;
        }

        // Fetch team skill checkboxes
        const selectedSkills = [];
        document.querySelectorAll('input[name="team-skills"]:checked').forEach(cb => {
            selectedSkills.push(cb.value);
        });

        const econPriceVal = document.getElementById('econ-price').value.trim();
        const econCogsVal = document.getElementById('econ-cogs').value.trim();
        const econCacVal = document.getElementById('econ-cac').value.trim();

        const startupData = {
            name: startupNameInput.value.trim(),
            sector: startupSectorInput.value,
            market: startupMarketInput.value,
            stage: startupStageInput.value,
            skills: selectedSkills,
            pitch: startupPitchInput.value.trim(),
            econ_price: econPriceVal ? parseFloat(econPriceVal) : null,
            econ_cogs: econCogsVal ? parseFloat(econCogsVal) : null,
            econ_cac: econCacVal ? parseFloat(econCacVal) : null
        };

        // Step 1: Check Jaccard Similarity against past ideas in Vault
        const vault = getVaultData();
        let maxSimilarity = 0;
        let similarIdeaName = "";
        
        vault.forEach(idea => {
            // Compare latest version pitch text
            const latestVer = idea.versions[idea.versions.length - 1];
            const similarity = calculateJaccardSimilarity(startupData.pitch, latestVer.pitch);
            if (similarity > maxSimilarity) {
                maxSimilarity = similarity;
                similarIdeaName = idea.name;
            }
        });

        // Save current pitch configuration reference
        currentPitchData = startupData;

        // Transition Screen
        pitchPitSection.classList.add('hidden');
        judgingArenaSection.classList.remove('hidden');
        judgingArenaSection.scrollIntoView({ behavior: 'smooth' });

        let quoteIndex = 0;
        loadingWitticisms.textContent = `"${LOADING_WITTY_STATEMENTS[0]}"`;
        
        const witticismsInterval = setInterval(() => {
            quoteIndex = (quoteIndex + 1) % LOADING_WITTY_STATEMENTS.length;
            loadingWitticisms.textContent = `"${LOADING_WITTY_STATEMENTS[quoteIndex]}"`;
        }, 900);

        try {
            // Run evaluation
            const result = await AIEngine.evaluate(startupData, savedApiKey);
            currentEvaluation = result;
            currentQuestion = result.initialQuestion;

            // Sync with LocalStorage Vault
            saveToVault(startupData, result);

            // Sync with Public Social Feed
            publishToPublicFeed(startupData, result);

            // Hide Loader
            clearInterval(witticismsInterval);
            judgingArenaSection.classList.add('hidden');
            
            // Set similarity warning if necessary
            if (maxSimilarity > 0.40) {
                similarityAlert.classList.remove('hidden');
                const percent = Math.round(maxSimilarity * 100);
                similarityAlertTitle.textContent = `Idea Similarity Warning (${percent}%)`;
                similarityAlertDesc.textContent = `This pitch is highly similar to your past validated startup: "${similarIdeaName}". Consider differentiating your target market or distribution channels.`;
            } else {
                similarityAlert.classList.add('hidden');
            }

            // Paint Result elements
            renderDashboardResults(startupData, result);

            // Display Results
            resultsArenaSection.classList.remove('hidden');
            resultsArenaSection.scrollIntoView({ behavior: 'smooth' });
            updateVaultCountBadge();

        } catch (error) {
            clearInterval(witticismsInterval);
            console.error(error);
            alert("Judgment cycle encountered an issue. Returning to pitch deck.");
            judgingArenaSection.classList.add('hidden');
            pitchPitSection.classList.remove('hidden');
        }
    });

    // ----------------------------------------------------
    // DASHBOARD RENDERING SYSTEM
    // ----------------------------------------------------
    function renderDashboardResults(input, result) {
        // Core elements
        resTagCategory.textContent = result.dna.category || input.sector;
        resStartupName.textContent = input.name;
        resStartupSubline.textContent = `${input.stage} • Focused on ${input.market}`;
        resRoast.textContent = result.roast;

        // Formats bullets for basic paragraphs
        resMarketPotential.innerHTML = formatAsBulletList(result.marketPotential);
        resMonetization.innerHTML = formatAsBulletList(result.monetization);
        resRisks.innerHTML = formatAsBulletList(result.risks);
        resSuggestions.innerHTML = formatAsBulletList(result.suggestions);

        // Feature 3: Market Gap Finder
        resGapSaturated.textContent = result.marketGaps.saturated;
        resGapUntapped.textContent = result.marketGaps.untapped;

        // Feature 4: Action Roadmap
        resRoadmap.innerHTML = '';
        result.roadmap.forEach((step, idx) => {
            const stepNode = document.createElement('div');
            stepNode.className = 'roadmap-step';
            stepNode.innerHTML = `
                <div class="roadmap-bullet">${idx + 1}</div>
                <div class="roadmap-content">
                    <span class="roadmap-week-label">${step.week.toUpperCase()}</span>
                    <h4 class="roadmap-action-title">${step.title}</h4>
                    <p class="roadmap-action-desc">${step.desc}</p>
                </div>
            `;
            resRoadmap.appendChild(stepNode);
        });

        // Feature 5: Co-Founder skill gaps
        resMissingSkills.innerHTML = result.missingSkills;

        // Feature 8: Confidence meters
        resConfidenceContainer.innerHTML = '';
        const confGauges = [
            { label: 'Market Data Density', val: result.confidence.market, color: 'var(--color-green)' },
            { label: 'Competitor Analysis', val: result.confidence.competitor, color: 'var(--color-blue)' },
            { label: 'Funding Prediction', val: result.confidence.funding, color: 'var(--color-amber)' }
        ];

        confGauges.forEach(gauge => {
            const gaugeRow = document.createElement('div');
            gaugeRow.className = 'dna-row';
            gaugeRow.innerHTML = `
                <div class="dna-label-wrapper">
                    <span class="dna-name">${gauge.label}</span>
                    <span class="dna-val-text" style="color: ${gauge.color}">${gauge.val}%</span>
                </div>
                <div class="dna-bar-track">
                    <div class="dna-bar-fill" style="background: ${gauge.color}; width: 0%"></div>
                </div>
            `;
            resConfidenceContainer.appendChild(gaugeRow);

            setTimeout(() => {
                gaugeRow.querySelector('.dna-bar-fill').style.width = `${gauge.val}%`;
            }, 100);
        });

        // DNA matrix
        const dnaData = result.dna;
        resDnaContainer.innerHTML = '';
        
        const dnaKeys = [
            { label: 'Growth Potential', val: dnaData.growthPotential, color: 'var(--color-green)' },
            { label: 'Risk Factor', val: dnaData.risk, color: 'var(--color-red)' },
            { label: 'Funding Potential', val: dnaData.fundingPotential, color: 'var(--color-blue)' },
            { label: 'Market Competition', val: dnaData.competition, color: 'var(--color-amber)' },
            { label: 'Founder Difficulty', val: dnaData.founderDifficulty, color: 'var(--color-purple)' }
        ];

        dnaKeys.forEach(dnaItem => {
            const dnaRow = document.createElement('div');
            dnaRow.className = 'dna-row';
            dnaRow.innerHTML = `
                <div class="dna-label-wrapper">
                    <span class="dna-name">${dnaItem.label}</span>
                    <span class="dna-val-text" style="color: ${dnaItem.color}">${dnaItem.val}%</span>
                </div>
                <div class="dna-bar-track">
                    <div class="dna-bar-fill" style="background: ${dnaItem.color}; width: 0%"></div>
                </div>
            `;
            resDnaContainer.appendChild(dnaRow);

            setTimeout(() => {
                dnaRow.querySelector('.dna-bar-fill').style.width = `${dnaItem.val}%`;
            }, 100);
        });

        // Circular dynamic score countups
        animateCircularScore('ring-final', resScoreFinal, result.finalScore);
        animateCircularScore('ring-funding', resScoreFunding, result.fundingReadinessScore);

        // Regional expansion grid
        resExpansionGrid.innerHTML = '';
        const getViabilityBadge = (score) => {
            if (score > 75) return '<span class="expansion-badge badge-high">High Viability</span>';
            if (score > 45) return '<span class="expansion-badge badge-medium">Medium Viability</span>';
            return '<span class="expansion-badge badge-low">Low Viability</span>';
        };

        const expansions = [
            { title: 'Ethiopia', text: result.expansionEthiopia || result.expansionEthiopiaData, score: result.dna.growthPotential - 10 },
            { title: 'East Africa', text: result.expansionEastAfrica || result.expansionEastAfricaData, score: result.dna.fundingPotential + 10 },
            { title: 'Broader Africa', text: result.expansionAfrica || result.expansionAfricaData, score: result.dna.growthPotential - 15 },
            { title: 'Global scaling', text: result.expansionGlobal || result.expansionGlobalData, score: 100 - result.dna.risk }
        ];

        expansions.forEach(exp => {
            const expCard = document.createElement('div');
            expCard.className = 'expansion-card';
            expCard.innerHTML = `
                <div class="expansion-header">
                    <span class="expansion-title">${exp.title}</span>
                    ${getViabilityBadge(exp.score)}
                </div>
                <p class="expansion-text">${exp.text}</p>
            `;
            resExpansionGrid.appendChild(expCard);
        });

        // Investor opinions
        resInvestorOpinion.textContent = `"${result.investorOpinion}"`;
        resFinalAdvice.textContent = result.finalAdvice;

        // Feature 6: Reset and Load Investor Q&A Chat logs
        loadInvestorQA(result.initialQuestion);

        // Feature 10: Community scoring
        loadCommunityRatings(result.finalScore, input.sector, input.name);
    }

    // ----------------------------------------------------
    // FEATURE 6: INTERACTIVE INVESTOR Q&A SIMULATOR
    // ----------------------------------------------------
    function loadInvestorQA(question) {
        resQaHistory.innerHTML = ''; // Wipe history
        
        // Append initial question bubble
        const judgeBubble = document.createElement('div');
        judgeBubble.className = 'chat-bubble chat-bubble-judge';
        judgeBubble.textContent = question;
        resQaHistory.appendChild(judgeBubble);

        // Reset inputs
        qaAnswerInput.value = '';
        qaAnswerInput.disabled = false;
        qaSubmitBtn.disabled = false;
        qaSubmitBtn.querySelector('span').textContent = "Submit Response";
        
        resQaHistory.scrollTop = resQaHistory.scrollHeight;
    }

    qaSubmitBtn.addEventListener('click', () => {
        const answer = qaAnswerInput.value.trim();
        if (!answer) {
            alert("Please provide a response before submitting.");
            return;
        }

        // Disable input
        qaAnswerInput.disabled = true;
        qaSubmitBtn.disabled = true;

        // Append Founder Bubble
        const founderBubble = document.createElement('div');
        founderBubble.className = 'chat-bubble chat-bubble-founder';
        founderBubble.textContent = answer;
        resQaHistory.appendChild(founderBubble);
        resQaHistory.scrollTop = resQaHistory.scrollHeight;

        // Typing Status
        const statusBubble = document.createElement('div');
        statusBubble.className = 'chat-bubble chat-bubble-status';
        statusBubble.textContent = "Processing strategic evaluation...";
        resQaHistory.appendChild(statusBubble);
        resQaHistory.scrollTop = resQaHistory.scrollHeight;

        // Call Q&A Evaluator after 1.5 seconds mock lag
        setTimeout(() => {
            resQaHistory.removeChild(statusBubble);

            const qaResult = AIEngine.evaluateAnswer(
                currentQuestion, 
                answer, 
                currentEvaluation.finalScore, 
                currentPitchData.sector
            );

            // Append Judge's retort
            const retortBubble = document.createElement('div');
            retortBubble.className = 'chat-bubble chat-bubble-judge';
            retortBubble.innerHTML = `<strong>Strategic Feedback:</strong><br>${qaResult.reply}`;
            resQaHistory.appendChild(retortBubble);
            resQaHistory.scrollTop = resQaHistory.scrollHeight;

            // Recalculate score live on gauges!
            animateCircularScore('ring-final', resScoreFinal, qaResult.newScore);
            
            // Adjust funding readiness slightly based on gain
            const rawFundingDiff = Math.round(qaResult.scoreChange * 0.7);
            const newFunding = Math.max(10, Math.min(99, currentEvaluation.fundingReadinessScore + rawFundingDiff));
            animateCircularScore('ring-funding', resScoreFunding, newFunding);

            // Update local storage record scores
            updateLocalStorageScores(currentPitchData.name, qaResult.newScore, newFunding);

            qaSubmitBtn.querySelector('span').textContent = "Response Validated";
        }, 1500);
    });

    // ----------------------------------------------------
    // FEATURE 10: ECOSYSTEM COMMUNITY RATINGS SIMULATOR
    // ----------------------------------------------------
    function loadCommunityRatings(score, sector, name) {
        // Find if this idea is currently listed in the public feed (local fallback or Supabase)
        const feed = getPublicFeed();
        const matched = feed.find(i => i.name.toLowerCase() === name.toLowerCase());

        let upvotes = Math.round(score * 0.4) + 12;
        let commentsList = [];

        if (matched) {
            upvotes = matched.upvotes || 0;
            commentsList = matched.comments || [];
        }

        // Base rating on score or upvotes
        const rawRating = (score / 20).toFixed(1);
        resCommunityScore.textContent = Math.max(2.1, Math.min(4.9, parseFloat(rawRating)));
        resCommunityVotes.textContent = upvotes; // Display live upvotes on the scorecard!

        resCommunityComments.innerHTML = '';
        
        // Show actual live peer comments!
        commentsList.forEach(c => {
            const commentNode = document.createElement('div');
            commentNode.className = 'community-comment-item';
            commentNode.innerHTML = `
                <div class="comment-header">
                    <span class="comment-author" style="color: var(--color-indigo); font-size: 0.75rem;">@${c.author}</span>
                    <span class="comment-rating text-amber" style="font-size: 0.7rem;">Verified Peer Review</span>
                </div>
                <p class="comment-text">${c.text}</p>
            `;
            resCommunityComments.appendChild(commentNode);
        });

        // Add a default comment if empty
        if (commentsList.length === 0) {
            resCommunityComments.innerHTML = '<p class="text-secondary" style="font-size: 0.8rem; text-align: center;">No peer reviews yet. Your idea has been published to the Landing Page feed! Invite peers to vote and comment.</p>';
        }

        // Copy Share Card Event
        shareSessionBtn.onclick = () => {
            const shareText = `Founder Arena AI Evaluation Summary:\n\nStartup: ${name}\nRating: ${score}/100\nEcosystem Benchmark: ${rawRating}/5.0\nSector: ${sector}\nUpvotes: ${upvotes}\n\nAccess the full report: http://127.0.0.1:8080`;
            navigator.clipboard.writeText(shareText);
            alert("Evaluation brief copied to clipboard.");
        };
    }

    // Publish a new evaluation session into the shared directory feed
    async function publishToPublicFeed(input, result) {
        const ideaId = 'idea_' + Date.now();
        const newIdea = {
            id: ideaId,
            name: input.name,
            sector: input.sector,
            market: input.market,
            stage: input.stage,
            pitch: input.pitch,
            upvotes: 1, // Start with self upvote
            score: result.finalScore,
            comments: []
        };

        if (supabase) {
            try {
                // Post to Supabase ideas table if configured
                const { error } = await supabase.from('ideas').insert(newIdea);
                if (error) throw error;
            } catch (err) {
                console.error("Supabase insert failed, saving to local feed:", err);
                saveLocalPublicIdea(newIdea);
            }
        } else {
            saveLocalPublicIdea(newIdea);
        }
    }

    function saveLocalPublicIdea(newIdea) {
        const feed = getPublicFeed();
        // Check if idea already exists in feed by name (update it or add it)
        const matchedIdx = feed.findIndex(i => i.name.toLowerCase() === newIdea.name.toLowerCase());
        if (matchedIdx > -1) {
            // Update the pitch and score, keep the upvotes and comments!
            feed[matchedIdx].pitch = newIdea.pitch;
            feed[matchedIdx].score = newIdea.score;
            feed[matchedIdx].sector = newIdea.sector;
            feed[matchedIdx].market = newIdea.market;
            feed[matchedIdx].stage = newIdea.stage;
        } else {
            feed.push(newIdea);
        }
        savePublicFeed(feed);
    }

    // ----------------------------------------------------
    // FEATURE 7: THE IDEA BATTLE ARENA CONTROLLER
    // ----------------------------------------------------
    function populateBattleSelectors() {
        const vault = getVaultData();
        
        battleIdeaASelect.innerHTML = '<option value="" disabled selected>Select from Vault...</option>';
        battleIdeaBSelect.innerHTML = '<option value="" disabled selected>Select from Vault...</option>';

        if (vault.length < 2) {
            simulateBattleBtn.disabled = true;
            simulateBattleBtn.querySelector('span').textContent = "Need at least 2 Vault ideas to clash ⚔️";
            return;
        }

        simulateBattleBtn.disabled = false;
        simulateBattleBtn.querySelector('span').textContent = "Simulate Battle Arena ⚔️";

        vault.forEach(idea => {
            const optA = document.createElement('option');
            optA.value = idea.name;
            optA.textContent = `${idea.name} (${idea.sector})`;
            battleIdeaASelect.appendChild(optA);

            const optB = document.createElement('option');
            optB.value = idea.name;
            optB.textContent = `${idea.name} (${idea.sector})`;
            battleIdeaBSelect.appendChild(optB);
        });
    }

    simulateBattleBtn.addEventListener('click', () => {
        const nameA = battleIdeaASelect.value;
        const nameB = battleIdeaBSelect.value;

        if (!nameA || !nameB) {
            alert("Please select both Primary and Secondary concepts to clash.");
            return;
        }

        if (nameA === nameB) {
            alert("You cannot pit an idea against itself! Select two distinct concepts.");
            return;
        }

        const vault = getVaultData();
        const ideaA = vault.find(i => i.name === nameA);
        const ideaB = vault.find(i => i.name === nameB);

        const latestA = ideaA.versions[ideaA.versions.length - 1];
        const latestB = ideaB.versions[ideaB.versions.length - 1];

        // Trigger loading clash
        battleLoadingSection.classList.remove('hidden');
        battleResultsSection.classList.add('hidden');
        battleLoadingSection.scrollIntoView({ behavior: 'smooth' });

        let statements = [
            "Analyzing target addressable markets...",
            "Comparing relative cash margin structures...",
            "Weighing operational logistics drag...",
            "Summoning champion crowns..."
        ];
        let loaderIdx = 0;
        const clashInterval = setInterval(() => {
            loaderIdx = (loaderIdx + 1) % statements.length;
            document.getElementById('battle-loading-sub').textContent = statements[loaderIdx];
        }, 600);

        setTimeout(() => {
            clearInterval(clashInterval);
            battleLoadingSection.classList.add('hidden');

            // Render Clashing Bars
            renderBattleComparisonMetrics(ideaA, latestA, ideaB, latestB);

            // Display Results
            battleResultsSection.classList.remove('hidden');
            battleResultsSection.scrollIntoView({ behavior: 'smooth' });
        }, 2200);
    });

    function renderBattleComparisonMetrics(ideaA, dataA, ideaB, dataB) {
        // Compare values side-by-side
        const metrics = [
            { label: 'Market Addressable Size', valA: dataA.dna.growthPotential, valB: dataB.dna.growthPotential },
            { label: 'Monetization Simplicity', valA: 100 - dataA.dna.founderDifficulty, valB: 100 - dataB.dna.founderDifficulty },
            { label: 'Funding Draw Potential', valA: dataA.dna.fundingPotential, valB: dataB.dna.fundingPotential },
            { label: 'Risk Protection Margin', valA: 100 - dataA.dna.risk, valB: 100 - dataB.dna.risk },
            { label: 'Aggregate Arena Score', valA: dataA.finalScore, valB: dataB.finalScore }
        ];

        battleMetricsBars.innerHTML = '';
        metrics.forEach(m => {
            const barNode = document.createElement('div');
            barNode.className = 'battle-bar-item';
            barNode.innerHTML = `
                <div class="battle-bar-lbl">${m.label}</div>
                <div class="battle-clash-tracks">
                    <div class="battle-idea-side-lbl battle-a-lbl">${m.valA}%</div>
                    <div class="battle-track-outer">
                        <div class="battle-fill-a" style="width: 0%"></div>
                    </div>
                    <div class="battle-param-vs">VS</div>
                    <div class="battle-track-outer">
                        <div class="battle-fill-b" style="width: 0%"></div>
                    </div>
                    <div class="battle-idea-side-lbl battle-b-lbl">${m.valB}%</div>
                </div>
            `;
            battleMetricsBars.appendChild(barNode);

            // Animate progress widths
            setTimeout(() => {
                barNode.querySelector('.battle-fill-a').style.width = `${m.valA}%`;
                barNode.querySelector('.battle-fill-b').style.width = `${m.valB}%`;
            }, 100);
        });

        // Determine Winner
        let winnerName = "";
        let rationale = "";

        if (dataA.finalScore > dataB.finalScore) {
            winnerName = ideaA.name;
            rationale = `"${ideaA.name}" (Score: ${dataA.finalScore}) defeats "${ideaB.name}" (Score: ${dataB.finalScore}) because its operational complexity is lower, it addresses a more critical transaction bottleneck, or possesses cleaner revenue monetization rails in the target market.`;
        } else if (dataB.finalScore > dataA.finalScore) {
            winnerName = ideaB.name;
            rationale = `"${ideaB.name}" (Score: ${dataB.finalScore}) defeats "${ideaA.name}" (Score: ${dataA.finalScore}) because its target market size is larger, it features a more robust co-founder skill alignment, or leverages a stronger low-bandwidth traction plan.`;
        } else {
            // Tie breaker based on risk
            if (dataA.dna.risk < dataB.dna.risk) {
                winnerName = ideaA.name;
                rationale = `After matching on final scores, "${ideaA.name}" claims victory over "${ideaB.name}" due to a significantly safer risk profile and more stable regulatory compliance roadmap.`;
            } else {
                winnerName = ideaB.name;
                rationale = `After matching on final scores, "${ideaB.name}" claims victory over "${ideaA.name}" due to a significantly safer risk profile and more stable regulatory compliance roadmap.`;
            }
        }

        battleWinnerName.textContent = winnerName;
        battleWinnerRoast.textContent = rationale;

        // Breakdown stats
        battleWinnerBreakdown.innerHTML = `
            <div class="battle-stat-node">
                <span class="score-label">${ideaA.name}</span>
                <span class="battle-stat-val text-secondary">${dataA.finalScore}</span>
            </div>
            <div class="battle-stat-node" style="border-left: 1px solid var(--card-border); border-right: 1px solid var(--card-border);">
                <span class="score-label">Outcome</span>
                <span class="battle-stat-val text-green">Calculated</span>
            </div>
            <div class="battle-stat-node">
                <span class="score-label">${ideaB.name}</span>
                <span class="battle-stat-val text-secondary">${dataB.finalScore}</span>
            </div>
        `;
    }

    // ----------------------------------------------------
    // FEATURE 1 & 9: CHRONOLOGICAL VAULT & TIMELINE
    // ----------------------------------------------------
    let activeFilter = 'All';

    // Renders the chronological vault card grid
    function renderVaultGrid() {
        const vault = getVaultData();
        vaultGrid.innerHTML = '';

        // Filter vault
        const filtered = vault.filter(idea => {
            if (activeFilter === 'All') return true;
            // Map general categories
            const latest = idea.versions[idea.versions.length - 1];
            const cat = (latest.dna.category || idea.sector).toLowerCase();
            return cat.includes(activeFilter.toLowerCase());
        });

        if (filtered.length === 0) {
            vaultEmptyState.classList.remove('hidden');
            vaultGrid.classList.add('hidden');
            return;
        }

        vaultEmptyState.classList.add('hidden');
        vaultGrid.classList.remove('hidden');

        filtered.forEach(idea => {
            const latest = idea.versions[idea.versions.length - 1];
            const card = document.createElement('div');
            card.className = 'card glass-card vault-card border-green';
            
            // Build Version Timeline HTML
            let timelineHtml = '';
            idea.versions.forEach(v => {
                const date = new Date(v.timestamp).toLocaleDateString();
                timelineHtml += `
                    <div class="evolution-node">
                        <div class="evolution-dot"></div>
                        <div class="evolution-header">
                            <span class="evolution-version">Iteration ${v.version}</span>
                            <span class="evolution-score">Rating: ${v.score}</span>
                        </div>
                        <p class="evolution-pitch-snippet">"${v.pitch.substring(0, 100)}..."</p>
                        ${v.version > 1 ? `<span class="evolution-improvement">Efficiency Gain: +${v.score - idea.versions[v.version - 2].score} points</span>` : ''}
                    </div>
                `;
            });

            card.innerHTML = `
                <div class="vault-card-header">
                    <div>
                        <span class="tag-category" style="color: var(--color-purple); font-size: 0.7rem;">${latest.dna.category || idea.sector}</span>
                        <h3 class="mt-xs">${idea.name}</h3>
                        <p class="text-secondary help-text">${latest.stage} • ${latest.market}</p>
                    </div>
                    <div class="vault-card-score">${latest.score}</div>
                </div>
                
                <p class="text-secondary mt-md" style="font-size: 0.85rem; line-height: 1.4;">
                    <strong>Evaluation Snippet:</strong> "${latest.roast.substring(0, 110)}..."
                </p>

                <!-- Expandable evolution timeline section -->
                <div class="timeline-evolution-wrapper mt-md hidden" id="timeline-evolution-${idea.name.replace(/\s+/g, '-')}">
                    <h4 class="score-label block mb-sm" style="font-size: 0.75rem;">Evolution Timeline</h4>
                    <div class="timeline-evolution-list mt-sm">
                        ${timelineHtml}
                    </div>
                </div>

                <div class="vault-card-actions">
                    <button class="btn btn-secondary btn-block btn-timeline-toggle flex-center" data-target="timeline-evolution-${idea.name.replace(/\s+/g, '-')}">
                        <span>View Timeline</span>
                    </button>
                    <button class="btn btn-primary flex-center btn-restore-vault" data-name="${idea.name}">
                        <span>Re-evaluate</span>
                    </button>
                </div>
            `;
            vaultGrid.appendChild(card);
        });

        // Bind timeline toggle buttons
        document.querySelectorAll('.btn-timeline-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-target');
                const targetPanel = document.getElementById(targetId);
                targetPanel.classList.toggle('hidden');
                btn.querySelector('span').textContent = targetPanel.classList.contains('hidden') ? "View Evolution Timeline" : "Hide Evolution Timeline";
            });
        });

        // Bind restore/pitch again buttons
        document.querySelectorAll('.btn-restore-vault').forEach(btn => {
            btn.addEventListener('click', () => {
                const ideaName = btn.getAttribute('data-name');
                const idea = vault.find(i => i.name === ideaName);
                const latest = idea.versions[idea.versions.length - 1];

                // Restore inputs
                startupNameInput.value = idea.name;
                startupSectorInput.value = idea.sector;
                startupMarketInput.value = latest.market;
                startupStageInput.value = latest.stage;
                startupPitchInput.value = latest.pitch;
                
                // Trigger checkbox restored
                document.querySelectorAll('input[name="team-skills"]').forEach(cb => {
                    cb.checked = latest.skills ? latest.skills.includes(cb.value) : false;
                });

                startupPitchInput.dispatchEvent(new Event('input'));
                switchTab('pitch');
            });
        });
    }

    // Vault Filter Pillars
    vaultCategoryFilters.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            vaultCategoryFilters.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeFilter = pill.getAttribute('data-filter');
            renderVaultGrid();
        });
    });

    // ----------------------------------------------------
    // LOCALSTORAGE CORE SYNC UTILITIES
    // ----------------------------------------------------
    function getVaultData() {
        const raw = localStorage.getItem('founder_arena_vault');
        return raw ? JSON.parse(raw) : [];
    }

    // Version-Syncing vault writer
    function saveToVault(input, result) {
        const vault = getVaultData();
        const matchedIdeaIdx = vault.findIndex(i => i.name.toLowerCase() === input.name.toLowerCase());

        const newVersionNode = {
            version: 1, // overwritten if match
            pitch: input.pitch,
            market: input.market,
            stage: input.stage,
            skills: input.skills,
            score: result.finalScore,
            roast: result.roast,
            timestamp: new Date().getTime(),
            dna: result.dna
        };

        if (matchedIdeaIdx > -1) {
            // Already exists -> append as a new Version / evolution step!
            const matchedIdea = vault[matchedIdeaIdx];
            newVersionNode.version = matchedIdea.versions.length + 1;
            matchedIdea.versions.push(newVersionNode);
            matchedIdea.sector = input.sector; // Update metadata
        } else {
            // New startup altogether
            const newIdea = {
                name: input.name,
                sector: input.sector,
                versions: [newVersionNode]
            };
            vault.push(newIdea);
        }

        localStorage.setItem('founder_arena_vault', JSON.stringify(vault));
    }

    // Live updater of Q&A score adjustments in LocalStorage
    function updateLocalStorageScores(name, finalScore, fundingScore) {
        const vault = getVaultData();
        const matchedIdea = vault.find(i => i.name.toLowerCase() === name.toLowerCase());
        if (matchedIdea) {
            const latest = matchedIdea.versions[matchedIdea.versions.length - 1];
            latest.score = finalScore;
            // Write adjustments back
            localStorage.setItem('founder_arena_vault', JSON.stringify(vault));
        }
    }

    function updateVaultCountBadge() {
        const vault = getVaultData();
        vaultCountBadge.textContent = vault.length;
    }

    // ----------------------------------------------------
    // PITCH SIMILARITY JACCARD COEFFICIENT (FEATURE 2)
    // ----------------------------------------------------
    function calculateJaccardSimilarity(textA, textB) {
        const tokenize = (text) => {
            // Remove common stop words to keep evaluation highly clean
            const stopWords = new Set(['the', 'and', 'a', 'we', 'are', 'is', 'for', 'in', 'to', 'of', 'on', 'with', 'our', 'an', 'at', 'by', 'it', 'its']);
            return text.toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .split(/\s+/)
                .filter(w => w.length > 2 && !stopWords.has(w));
        };

        const tokensA = new Set(tokenize(textA));
        const tokensB = new Set(tokenize(textB));

        if (tokensA.size === 0 || tokensB.size === 0) return 0;

        // Compute intersection size
        let intersection = 0;
        tokensA.forEach(t => {
            if (tokensB.has(t)) intersection++;
        });

        // Compute Jaccard coefficient: Intersection / Union
        const union = tokensA.size + tokensB.size - intersection;
        return intersection / union;
    }

    // ----------------------------------------------------
    // NAVIGATION CONTROLLER: REFINE PITCH
    // ----------------------------------------------------
    refinePitchBtn.addEventListener('click', () => {
        resultsArenaSection.classList.add('hidden');
        pitchPitSection.classList.remove('hidden');
        pitchPitSection.scrollIntoView({ behavior: 'smooth' });
    });

    exportPdfBtn.addEventListener('click', () => {
        if (!currentEvaluation || !currentPitchData) {
            alert("No active evaluation to export. Please submit a pitch first!");
            return;
        }

        const data = currentEvaluation;
        const input = currentPitchData;

        // Compile Markdown
        let md = `# FOUNDER ARENA AI — EVALUATION BRIEF\n`;
        md += `==================================================\n`;
        md += `Startup: ${input.name.toUpperCase()}\n`;
        md += `Sector: ${input.sector} | Target Market: ${input.market} | Stage: ${input.stage}\n`;
        md += `Date of Evaluation: ${new Date().toLocaleDateString()}\n`;
        md += `==================================================\n\n`;

        md += `## ACCELERATOR SCORECARD\n`;
        md += `--------------------------------------------------\n`;
        md += `* Global Rating Score: ${data.finalScore}/100\n`;
        md += `* Investability Score: ${data.fundingReadinessScore}/100\n\n`;

        md += `## EXECUTIVE ROAST\n`;
        md += `--------------------------------------------------\n`;
        md += `"${data.roast}"\n\n`;

        if (input.econ_price || input.econ_cogs || input.econ_cac) {
            md += `## UNIT ECONOMICS STATEMENT\n`;
            md += `--------------------------------------------------\n`;
            if (input.econ_price) md += `* Price per Unit: $${input.econ_price}\n`;
            if (input.econ_cogs) md += `* COGS per Unit: $${input.econ_cogs}\n`;
            if (input.econ_cac) md += `* CAC: $${input.econ_cac}\n`;
            if (input.econ_price && input.econ_cogs) {
                const margin = (input.econ_price - input.econ_cogs).toFixed(2);
                const marginPercent = (((input.econ_price - input.econ_cogs) / input.econ_price) * 100).toFixed(1);
                md += `* Estimated Unit Margin: $${margin} (${marginPercent}%)\n`;
            }
            md += `\n`;
        }

        md += `## VENTURE DNA MATRIX\n`;
        md += `--------------------------------------------------\n`;
        md += `* Category Profile: ${data.dna.category}\n`;
        md += `* Growth Potential: ${data.dna.growthPotential}%\n`;
        md += `* Risk Factor: ${data.dna.risk}%\n`;
        md += `* Funding Potential: ${data.dna.fundingPotential}%\n`;
        md += `* Market Competition: ${data.dna.competition}%\n`;
        md += `* Founder Difficulty: ${data.dna.founderDifficulty}%\n\n`;

        md += `## MARKET POSITIONING & GAP ANALYSIS\n`;
        md += `--------------------------------------------------\n`;
        md += `* Saturated Segments (Red Zone): ${data.marketGaps.saturated}\n`;
        md += `* Untapped Opportunities (Green Zone): ${data.marketGaps.untapped}\n\n`;

        md += `## PITCH NARRATIVE SUBMITTED\n`;
        md += `--------------------------------------------------\n`;
        md += `"${input.pitch}"\n\n`;

        md += `## MARKET POTENTIAL\n`;
        md += `--------------------------------------------------\n`;
        md += `${data.marketPotential}\n\n`;

        md += `## MONETIZATION STRATEGY\n`;
        md += `--------------------------------------------------\n`;
        md += `${data.monetization}\n\n`;

        md += `## CRITICAL RISKS\n`;
        md += `--------------------------------------------------\n`;
        md += `${data.risks}\n\n`;

        md += `## STRATEGIC SUGGESTIONS & PIVOTS\n`;
        md += `--------------------------------------------------\n`;
        md += `${data.suggestions}\n\n`;

        md += `## 30-DAY OPERATIONAL ROADMAP\n`;
        md += `--------------------------------------------------\n`;
        data.roadmap.forEach((step, idx) => {
            md += `${step.week}: ${step.title}\n`;
            md += `Action: ${step.desc}\n\n`;
        });

        md += `## CO-FOUNDER EXPERTISE GAPS\n`;
        md += `--------------------------------------------------\n`;
        // Strip html tags from missing skills
        const cleanSkills = data.missingSkills.replace(/<[^>]*>/g, '');
        md += `${cleanSkills}\n\n`;

        md += `## VC PARTNER TAKEAWAY\n`;
        md += `--------------------------------------------------\n`;
        md += `"${data.investorOpinion}"\n\n`;

        md += `## CORE ADVICE\n`;
        md += `--------------------------------------------------\n`;
        md += `"${data.finalAdvice}"\n\n`;

        md += `==================================================\n`;
        md += `Generated by Founder Arena AI Accelerator. (c) 2026\n`;

        // Download logic
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `${input.name.replace(/\s+/g, '_')}_Evaluation_Report.md`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Circular progress gauge filler and numerical count-upper
    function animateCircularScore(circleId, displayElement, targetScore) {
        const ring = document.getElementById(circleId);
        if (!ring) return;

        ring.style.strokeDashoffset = '251.2';
        displayElement.textContent = '0';

        const circumference = 251.2;
        const offset = circumference - (targetScore / 100) * circumference;

        setTimeout(() => {
            ring.style.strokeDashoffset = offset;
        }, 150);

        let currentVal = 0;
        const speed = Math.max(10, Math.floor(1200 / targetScore));
        const counterInterval = setInterval(() => {
            currentVal++;
            displayElement.textContent = currentVal;
            if (currentVal >= targetScore) {
                clearInterval(counterInterval);
                displayElement.textContent = targetScore;
            }
        }, speed);
    }

    // Paragraph lists bullet converters
    function formatAsBulletList(text) {
        if (!text) return '';
        let cleanText = text.trim();
        if (cleanText.includes('\n')) {
            const lines = cleanText.split('\n').filter(line => line.trim() !== '');
            return `<ul class="section-bullet-list">` + 
                lines.map(line => `<li>${line.replace(/^[-\*\d\.\s]+/, '')}</li>`).join('') + 
                `</ul>`;
        }
        
        const sentences = cleanText.split('. ').filter(s => s.trim().length > 10);
        if (sentences.length > 1) {
            return `<ul class="section-bullet-list">` + 
                sentences.map(s => `<li>${s.trim().replace(/\.$/, '')}.</li>`).join('') + 
                `</ul>`;
        }
        
        return `<p class="text-secondary">${cleanText}</p>`;
    }
});
