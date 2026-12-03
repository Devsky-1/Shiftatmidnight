/* ==========================================================================
   Shift At Midnight - Enhanced Horror Atmosphere & Full Multi-Anchor Manager
   Featuring Silent Background Asset Preloader for Instant WebGL Game Launch
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. Global Fetch Cache Interceptor (Forces HTTP Cache for heavy WebGL Assets)
   -------------------------------------------------------------------------- */
(function() {
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
        let url = typeof input === 'string' ? input : (input instanceof Request ? input.url : '');
        
        if (
            url.includes('ShiftAtMidnightPort.data') || 
            url.includes('ShiftAtMidnightPort.wasm') ||
            url.includes('ShiftAtMidnightPort.framework.js')
        ) {
            console.log(`[Fetch Cache Interceptor] Intercepted and forcing HTTP cache for: ${url.split('/').pop()}`);
            init = init || {};
            init.cache = 'force-cache';
            init.mode = 'cors';
        }
        return originalFetch(input, init);
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    initScrollSpy();
    initHeroParticleCanvas();
    initHeroParallax();
    initSecurityInterceptors();
    initGameModal();
    initSearchFilter();
    initLegalModals();
    initCharacterTabs();
    initVideoCards();
    initMobileMenu();
    initMobileTouchControls();
});

/* --------------------------------------------------------------------------
   1. Multi-Page Architecture Timeline Click Router
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    // Click navigation binding for left timeline (MPA Routing)
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item) => {
        item.addEventListener('click', () => {
            const targetUrl = item.getAttribute('data-target');
            if (targetUrl) {
                window.location.href = targetUrl;
            }
        });
    });
}

/* --------------------------------------------------------------------------
   2. Ambient Horror Canvas FX (Floating Red Embers & Fog Mist)
   -------------------------------------------------------------------------- */
function initHeroParticleCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 65;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.5 + 0.5,
            speedY: - (Math.random() * 0.8 + 0.2),
            speedX: (Math.random() - 0.5) * 0.4,
            opacity: Math.random() * 0.8 + 0.2,
            color: Math.random() > 0.4 ? 'rgba(255, 193, 7, ' : 'rgba(230, 57, 70, '
        });
    }

    function render() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;

            if (p.y < 0) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.opacity + ')';
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color + '0.8)';
            ctx.fill();
        });

        requestAnimationFrame(render);
    }

    render();
}

/* --------------------------------------------------------------------------
   3. Hero Background Mouse Movement Parallax Shift
   -------------------------------------------------------------------------- */
function initHeroParallax() {
    const heroSection = document.getElementById('hero');
    const heroBg = document.querySelector('.hero-bg-layer');
    if (!heroSection || !heroBg) return;

    heroSection.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.015;
        heroBg.style.transform = `scale(1.08) translate(${moveX}px, ${moveY}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        heroBg.style.transform = `scale(1.05) translate(0, 0)`;
    });
}

/* --------------------------------------------------------------------------
   4. Security Interceptors (WebGL Navigation Locking)
   -------------------------------------------------------------------------- */
function initSecurityInterceptors() {
    const originalWindowOpen = window.open;
    window.open = function (url, target, features) {
        const gameModal = document.getElementById('modal-game');
        const isGameOpen = gameModal && gameModal.classList.contains('open');
        const activeEl = document.activeElement;
        const isUnityFocused = activeEl && activeEl.id === 'unity-game-canvas';

        // 仅在玩家聚焦操作 Unity 画布时拦截游戏内部触发的意外弹窗，不影响正常页面与 AdSense 交互
        if (isGameOpen && isUnityFocused) {
            console.warn('[Security Intercepted] Blocked in-game popup window.open to:', url);
            return null;
        }
        return originalWindowOpen.apply(this, arguments);
    };
}

/* --------------------------------------------------------------------------
   5. Background Silent Game Preloader Disabled
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   6. PLAY Unity WebGL Interactive Modal Controller
   -------------------------------------------------------------------------- */
let unityInstanceRef = null;
let isUnityLoading = false;
let mobileTouchController = null;

function isTouchCapableDevice() {
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const isCoarseOnly = typeof window.matchMedia === 'function'
        && window.matchMedia('(pointer: coarse)').matches
        && !window.matchMedia('(any-pointer: fine)').matches;
    return isMobileUA || isIPadOS || isCoarseOnly;
}

function initGameModal() {
    const gameModal = document.getElementById('modal-game');
    const playButtons = document.querySelectorAll('.btn-play-demo');
    const closeBtn = document.getElementById('btn-close-game');
    const loadingText = document.getElementById('game-loading-text');

    if (!gameModal) return;

    // Mobile warning button events
    const mobileContinueBtn = document.getElementById('btn-mobile-continue');
    const mobileCopyLinkBtn = document.getElementById('btn-mobile-copy-link');

    if (mobileContinueBtn) {
        mobileContinueBtn.addEventListener('click', () => {
            const standardContent = document.getElementById('loading-standard-content');
            const mobileWarning = document.getElementById('loading-mobile-warning');
            if (standardContent && mobileWarning) {
                standardContent.style.display = 'flex';
                mobileWarning.style.display = 'none';
            }
            if (!unityInstanceRef && !isUnityLoading) {
                loadUnityWebGLPlayer();
            }
        });
    }

    if (mobileCopyLinkBtn) {
        mobileCopyLinkBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href)
                .then(() => {
                    mobileCopyLinkBtn.innerHTML = "✅ Link copied! Please open it on your PC.";
                    setTimeout(() => {
                        mobileCopyLinkBtn.innerHTML = "🔗 Copy Link for PC";
                    }, 3000);
                })
                .catch(err => {
                    console.error("Copy failed:", err);
                    mobileCopyLinkBtn.innerHTML = "❌ Copy failed. Please copy manually.";
                });
        });
    }

    const retryBtn = document.getElementById('game-retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            retryBtn.style.display = 'none';
            if (loadingText) loadingText.textContent = "Downloading Game Engine Assets (0%)...";
            const loadingOverlay = document.getElementById('game-loading-overlay');
            if (loadingOverlay) { loadingOverlay.style.display = 'flex'; loadingOverlay.style.opacity = '1'; }
            unityInstanceRef = null;
            isUnityLoading = false;
            loadUnityWebGLPlayer();
        });
    }

    playButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openGameModal();
        });
    });

    closeBtn.addEventListener('click', () => {
        closeGameModal();
    });

    const fullscreenBtn = document.getElementById('btn-fullscreen-game');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', () => {
            const canvas = document.getElementById('unity-game-canvas');
            const wrapper = document.querySelector('.game-canvas-wrapper');
            const useTouchFullscreen = mobileTouchController && mobileTouchController.isEnabled();

            // When mobile touch HUD is active, fullscreen the wrapper so virtual buttons stay visible;
            // on PC (touch HUD off), preserve the original Unity fullscreen & pointer lock behavior untouched.
            if (useTouchFullscreen && wrapper) {
                if (document.fullscreenElement || document.webkitFullscreenElement) {
                    if (document.exitFullscreen) {
                        document.exitFullscreen();
                    } else if (document.webkitExitFullscreen) {
                        document.webkitExitFullscreen();
                    }
                } else if (wrapper.requestFullscreen) {
                    wrapper.requestFullscreen().catch(() => {});
                } else if (wrapper.webkitRequestFullscreen) {
                    wrapper.webkitRequestFullscreen();
                }
                return;
            }

            if (unityInstanceRef && typeof unityInstanceRef.SetFullscreen === 'function') {
                unityInstanceRef.SetFullscreen(1);
            } else {
                if (canvas) {
                    if (canvas.requestFullscreen) {
                        canvas.requestFullscreen();
                    } else if (canvas.webkitRequestFullscreen) {
                        canvas.webkitRequestFullscreen();
                    } else if (canvas.msRequestFullscreen) {
                        canvas.msRequestFullscreen();
                    }
                }
            }
            // Request Pointer Lock to ensure 360-degree rotation works immediately
            if (canvas && canvas.requestPointerLock) {
                canvas.requestPointerLock();
            }
            // Experimental Keyboard Lock API to prevent ESC from exiting fullscreen
            if ('keyboard' in navigator && navigator.keyboard.lock) {
                navigator.keyboard.lock(['Escape']).catch(e => console.warn('Keyboard lock failed', e));
            }
        });
    }

    // Automatically attempt to lock the Escape key when entering fullscreen via any method
    document.addEventListener('fullscreenchange', () => {
        const isTouchHud = mobileTouchController && mobileTouchController.isEnabled();
        if (!isTouchHud && document.fullscreenElement && 'keyboard' in navigator && navigator.keyboard.lock) {
            navigator.keyboard.lock(['Escape']).catch(e => console.warn('Keyboard lock failed on fullscreenchange', e));
        }
    });

    function openGameModal() {
        gameModal.classList.add('open');
        document.body.style.overflow = 'hidden';

        const isMobile = isTouchCapableDevice();
        if (mobileTouchController) {
            mobileTouchController.syncForDevice(isMobile);
        }

        if (isMobile) {
            gameModal.classList.add('mobile-mode');
            // Update mobile warning message to reflect built-in touch controls
            const standardContent = document.getElementById('loading-standard-content');
            const mobileWarning = document.getElementById('loading-mobile-warning');
            if (standardContent && mobileWarning) {
                const warningDesc = mobileWarning.querySelector('p');
                if (warningDesc) {
                    warningDesc.innerHTML = 'Mobile virtual controls (joystick, interact, flashlight, sprint &amp; crouch) are enabled! <strong>Rotate to landscape</strong> for the best view. Note: WebGL uses high memory on older mobile devices.';
                }
                if (mobileContinueBtn) {
                    mobileContinueBtn.textContent = '▶ Start Game with Touch Controls';
                    mobileContinueBtn.style.opacity = '1';
                    mobileContinueBtn.style.borderColor = 'var(--accent-yellow)';
                    mobileContinueBtn.style.color = 'var(--accent-yellow)';
                }
                standardContent.style.display = 'none';
                mobileWarning.style.display = 'flex';
            }
        } else {
            gameModal.classList.remove('mobile-mode');
            // Standard PC logic
            const standardContent = document.getElementById('loading-standard-content');
            const mobileWarning = document.getElementById('loading-mobile-warning');
            if (standardContent && mobileWarning) {
                standardContent.style.display = 'flex';
                mobileWarning.style.display = 'none';
            }
            if (!unityInstanceRef && !isUnityLoading) {
                loadUnityWebGLPlayer();
            }
        }
    }

    function closeGameModal() {
        gameModal.classList.remove('open');
        document.body.style.overflow = 'auto';
        if (mobileTouchController) {
            mobileTouchController.releaseAllInputs();
        }
    }

    function loadUnityWebGLPlayer() {
        isUnityLoading = true;
        const buildUrl = "Build";
        const loaderUrl = buildUrl + "/ShiftAtMidnightPort.loader.js";

        const config = {
            dataUrl: buildUrl + "/ShiftAtMidnightPort.data",
            frameworkUrl: buildUrl + "/ShiftAtMidnightPort.framework.js",
            codeUrl: buildUrl + "/ShiftAtMidnightPort.wasm",
            streamingAssetsUrl: "StreamingAssets",
            companyName: "BunMuen",
            productName: "ShiftAtMidnight",
            productVersion: "1.00",
        };

        if (loadingText) {
            loadingText.textContent = "Downloading Game Engine Assets (0%)...";
        }

        const startInstantiation = () => {
            if (typeof createUnityInstance === 'function') {
                createUnityInstance(
                    document.getElementById("unity-game-canvas"),
                    config,
                    (progress) => {
                        let percentage = Math.round(progress * 100);
                        if (loadingText) {
                            loadingText.textContent = `Loading Shift At Midnight WebGL... ${percentage}%`;
                        }
                    }
                )
                    .then((instance) => {
                        unityInstanceRef = instance;
                        isUnityLoading = false;
                        const loadingOverlay = document.getElementById('game-loading-overlay');
                        if (loadingOverlay) {
                            loadingOverlay.style.opacity = '0';
                            setTimeout(() => loadingOverlay.style.display = 'none', 500);
                        }
                        // Target a smooth 30–50 FPS range (aim ~45). Actual FPS depends on device.
                        try {
                            if (typeof unityInstanceRef.SendMessage === 'function') {
                                unityInstanceRef.SendMessage('GameManager', 'SetTargetFramerate', 45);
                            } else if (typeof unityInstanceRef.SetTargetFramerate === 'function') {
                                unityInstanceRef.SetTargetFramerate(45);
                            }
                        } catch (e) {
                            console.warn('Could not set Unity target framerate:', e);
                        }
                        console.log("Shift At Midnight Unity Instance Loaded Successfully!");
                    })
                    .catch((err) => {
                        console.error("Unity Load Error:", err);
                        isUnityLoading = false;
                        if (loadingText) loadingText.textContent = "Load failed. Tap Retry.";
                        const retryBtn = document.getElementById('game-retry-btn');
                        if (retryBtn) retryBtn.style.display = 'inline-block';
                    });
            }
        };

        if (typeof createUnityInstance === 'function') {
            startInstantiation();
        } else {
            const script = document.createElement("script");
            script.src = loaderUrl;
            script.onload = startInstantiation;
            document.body.appendChild(script);
        }

        // Expose to global scope so the orientation/start flow can launch the game
        window.openGameModal = openGameModal;
        window.loadUnityWebGLPlayer = loadUnityWebGLPlayer;
    }
}

/* --------------------------------------------------------------------------
   7. Search & Filter Component
   -------------------------------------------------------------------------- */
function initSearchFilter() {
    const searchInput = document.getElementById('global-search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.entity-card, .feature-card, .blog-card, .media-item');

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (query === '' || text.includes(query)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

/* --------------------------------------------------------------------------
   8. Character & Entity Dossier Tab Controller
   -------------------------------------------------------------------------- */
function initCharacterTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const entityCards = document.querySelectorAll('.entity-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-tab');
            entityCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   9. Legal Protocols Modals & Accordions
   -------------------------------------------------------------------------- */
const legalContents = {
    terms: `
        <h2>SOFTWARE SERVICE & TERMS OF USE AGREEMENT</h2>
        <p><strong>Effective Date: July 2026 | Shift At Midnight Official Publication</strong></p>
        <p>Welcome to <em>Shift At Midnight</em>. By accessing or playing this game landing demo, purchasing through Steam, or participating in multiplayer sessions, you agree to be bound by the following software license terms and conditions.</p>
        <h3>1. License Grant & Scope</h3>
        <p>Bun Muen and Kwalee Ltd. grant you a personal, non-exclusive, non-transferable, limited license to install and play <em>Shift At Midnight</em> for non-commercial entertainment purposes. Reverse engineering, decompiling binary assets, or redistributing game code without authorization is strictly prohibited.</p>
        <h3>2. Online Multiplayer Rules</h3>
        <p>In-game proximity voice chat and co-op detective sessions require compliance with community conduct standards. Harassment, hateful speech, cheating, or intentionally revealing doppelganger identity cues through exploits will result in permanent ban.</p>
    `,
    privacy: `
        <h2>PLAYER PRIVACY POLICY</h2>
        <p><strong>Last Updated: July 2026</strong></p>
        <p>We respect player privacy and are dedicated to protecting your data across all web tools and online multiplayer shifts in <em>Shift At Midnight</em>.</p>
        <h3>1. Information We Collect</h3>
        <p>We log anonymous WebGL performance diagnostic metrics, crash reports, and peer-to-peer session tokens used exclusively for matchmaking and proximity voice routing.</p>
    `,
    disclaimer: `
        <h2>HEALTH WARNING & DISCLAIMER</h2>
        <p><strong>IMPORTANT: READ BEFORE PLAYING</strong></p>
        <p><em>Shift At Midnight</em> contains intense psychological horror elements, sudden jump scares, flickering fluorescent lights, grotesque monster transformations, and high-tension gameplay.</p>
        <h3>1. Photosensitive Seizure Warning</h3>
        <p>A small percentage of individuals may experience epileptic seizures when exposed to certain light patterns or flashing lights in video games. If you experience dizziness or disorientation while playing, IMMEDIATELY DISCONTINUE PLAY.</p>
    `,
    conduct: `
        <h2>PLAYER CODE OF CONDUCT</h2>
        <p>To ensure a safe and terrifying experience for all 3-player co-op detective squads, every player must abide by these rules:</p>
        <ul>
            <li><strong>Integrity:</strong> Do not use third-party wallhacks, entity detectors, or auto-interrogation scripts.</li>
            <li><strong>Teamwork:</strong> Help your shift partners stock shelves, check customer IDs, and barricade doors when doppelgangers attack.</li>
            <li><strong>Voice Etiquette:</strong> Keep proximity voice communication clear and free of abusive background noise.</li>
        </ul>
    `
};

function initLegalModals() {
    const legalModal = document.getElementById('modal-legal');
    const legalTitle = document.getElementById('legal-modal-title');
    const legalBody = document.getElementById('legal-modal-body');
    const closeBtn = document.getElementById('btn-close-legal');
    const legalTriggers = document.querySelectorAll('[data-legal]');

    if (!legalModal) return;

    legalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const type = trigger.getAttribute('data-legal');
            if (legalContents[type]) {
                legalTitle.textContent = trigger.textContent || "Legal Agreement";
                legalBody.innerHTML = legalContents[type];
                legalModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeBtn.addEventListener('click', () => {
        legalModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
}



/* --------------------------------------------------------------------------
   11. Interactive Video Showcase Play/Pause Controller
   -------------------------------------------------------------------------- */
function initVideoCards() {
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        const video = card.querySelector('video');
        const overlay = card.querySelector('.video-play-overlay');
        const playIcon = card.querySelector('.play-icon');
        if (!video || !overlay) return;

        video.addEventListener('play', () => {
            if (playIcon) playIcon.innerHTML = '❚❚';
            overlay.style.opacity = '0';
        });

        video.addEventListener('pause', () => {
            if (playIcon) playIcon.innerHTML = '▶';
            overlay.style.opacity = '1';
        });

        card.addEventListener('click', (e) => {
            e.preventDefault();
            if (video.paused) {
                video.play().catch(err => console.warn("Video play notice:", err));
            } else {
                video.pause();
            }
        });
    });
}


/* --------------------------------------------------------------------------
   12. Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const headerNav = document.querySelector('.header-nav');
    if (mobileMenuBtn && headerNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = headerNav.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
        });
    }
}

/* --------------------------------------------------------------------------
   13. Mobile Virtual Touch Controls & Unity WebGL Input Bridge
   -------------------------------------------------------------------------- */
function initMobileTouchControls() {
    const gameModal = document.getElementById('modal-game');
    const modalHeader = gameModal ? gameModal.querySelector('.game-modal-header') : null;
    const canvasWrapper = gameModal ? gameModal.querySelector('.game-canvas-wrapper') : null;
    const canvas = document.getElementById('unity-game-canvas');
    if (!gameModal || !modalHeader || !canvasWrapper || !canvas) return;

    // Mark header title span for ellipsis truncation on narrow mobile screens
    const headerTitleSpan = modalHeader.querySelector('span');
    if (headerTitleSpan) {
        headerTitleSpan.classList.add('game-modal-title-text');
    }

    // Add toggle button in modal header right before fullscreen button
    const headerActions = modalHeader.querySelector('div');
    const fullscreenBtn = document.getElementById('btn-fullscreen-game');
    const touchToggleBtn = document.createElement('button');
    touchToggleBtn.id = 'btn-toggle-touch';
    touchToggleBtn.className = 'btn-toggle-touch';
    touchToggleBtn.type = 'button';
    touchToggleBtn.title = 'Toggle On-Screen Touch Controls';
    touchToggleBtn.innerHTML = '🎮 TOUCH';
    if (headerActions && fullscreenBtn) {
        headerActions.insertBefore(touchToggleBtn, fullscreenBtn);
    } else if (headerActions) {
        headerActions.appendChild(touchToggleBtn);
    }

    // Build virtual controls overlay inside .game-canvas-wrapper
    const overlay = document.createElement('div');
    overlay.id = 'mobile-touch-controls';
    overlay.className = 'mobile-controls-overlay';
    overlay.setAttribute('aria-label', 'Mobile Virtual Game Controls');
    overlay.innerHTML = `
        <div class="mobile-rotate-hint" id="mobile-rotate-hint">
            <span>↻ Rotate to landscape for best controls</span>
            <button type="button" id="btn-dismiss-rotate-hint" aria-label="Dismiss hint">✕</button>
        </div>

        <div class="mobile-top-bar">
            <button type="button" class="mobile-mini-btn" data-key="Escape" data-code="Escape" data-keycode="27" aria-label="Pause or Exit Menu">ESC</button>
            <button type="button" class="mobile-mini-btn" id="btn-mobile-keyboard" aria-label="Open Soft Keyboard for Terminal">⌨ KEYBOARD</button>
            <button type="button" class="mobile-mini-btn" id="btn-mobile-ghost" aria-label="Toggle Control Opacity">👁 DIM</button>
        </div>

        <div class="mobile-left-cluster">
            <div class="mobile-left-toggles">
                <button type="button" class="mobile-pill-btn" id="btn-mobile-sprint" data-toggle-key="ShiftLeft" data-key="Shift" data-keycode="16" aria-pressed="false">⚡ RUN</button>
                <button type="button" class="mobile-pill-btn" id="btn-mobile-crouch" data-toggle-key="KeyC" data-key="c" data-keycode="67" aria-pressed="false">⬇ CROUCH</button>
            </div>
            <div class="mobile-joystick-base" id="mobile-joystick-base" role="application" aria-label="Movement Joystick">
                <span class="joystick-dir-hint top">W</span>
                <span class="joystick-dir-hint bottom">S</span>
                <span class="joystick-dir-hint left">A</span>
                <span class="joystick-dir-hint right">D</span>
                <div class="mobile-joystick-knob" id="mobile-joystick-knob"></div>
            </div>
        </div>

        <div class="mobile-right-cluster">
            <button type="button" class="mobile-action-btn btn-primary-act" data-mouse="0" aria-label="Use or Scan (Left Click)">
                <span class="btn-key-icon">USE</span>
                <span class="btn-key-sub">LMB</span>
            </button>
            <button type="button" class="mobile-action-btn btn-e" data-key="e" data-code="KeyE" data-keycode="69" aria-label="Interact (E)">
                <span class="btn-key-icon">E</span>
                <span class="btn-key-sub">ACT</span>
            </button>
            <button type="button" class="mobile-action-btn btn-rmb" data-mouse="2" aria-label="Zoom or Secondary (Right Click)">
                <span class="btn-key-icon">RMB</span>
                <span class="btn-key-sub">ZOOM</span>
            </button>
            <button type="button" class="mobile-action-btn btn-f" data-key="f" data-code="KeyF" data-keycode="70" aria-label="Flashlight (F)">
                <span class="btn-key-icon">F</span>
                <span class="btn-key-sub">LIGHT</span>
            </button>
            <button type="button" class="mobile-action-btn btn-jump" data-key=" " data-code="Space" data-keycode="32" aria-label="Jump (Space)">
                <span class="btn-key-icon">▲</span>
                <span class="btn-key-sub">JUMP</span>
            </button>
            <button type="button" class="mobile-action-btn btn-g" data-key="g" data-code="KeyG" data-keycode="71" aria-label="Drop Item (G)">
                <span class="btn-key-icon">G</span>
                <span class="btn-key-sub">DROP</span>
            </button>
            <button type="button" class="mobile-action-btn btn-r" data-key="r" data-code="KeyR" data-keycode="82" aria-label="Reload (R)">
                <span class="btn-key-icon">R</span>
                <span class="btn-key-sub">RELOAD</span>
            </button>
        </div>

        <input type="text" id="mobile-keyboard-proxy" class="mobile-keyboard-proxy" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-hidden="true">
    `;
    canvasWrapper.appendChild(overlay);

    let enabled = isTouchCapableDevice();
    let userManualOverride = null;
    const activeKeys = new Map();
    const activeMouseButtons = new Set();

    function applyVisibility() {
        overlay.classList.toggle('visible', enabled);
        touchToggleBtn.classList.toggle('active', enabled);
        if (!enabled) {
            releaseAllInputs();
        }
    }

    function createUnityKeyEvent(type, code, key, keyCode, charCode = 0) {
        const shiftHeld = activeKeys.has('ShiftLeft');
        const ctrlHeld = activeKeys.has('ControlLeft');
        const ev = new KeyboardEvent(type, {
            key,
            code,
            location: code === 'ShiftLeft' ? 1 : 0,
            ctrlKey: ctrlHeld,
            shiftKey: shiftHeld,
            altKey: false,
            metaKey: false,
            repeat: false,
            bubbles: true,
            cancelable: true
        });
        // Ensure legacy keyCode/which/charCode properties remain populated across iOS Safari & Chrome
        try {
            Object.defineProperty(ev, 'keyCode', { get: () => keyCode });
            Object.defineProperty(ev, 'which', { get: () => keyCode });
            Object.defineProperty(ev, 'charCode', { get: () => charCode });
        } catch (_) {}
        return ev;
    }

    function dispatchUnityKey(code, key, keyCode, isDown) {
        if (isDown) {
            if (activeKeys.has(code)) return;
            activeKeys.set(code, { key, keyCode });
            try { canvas.focus({ preventScroll: true }); } catch (_) {}
            canvas.dispatchEvent(createUnityKeyEvent('keydown', code, key, keyCode, 0));
        } else {
            if (!activeKeys.has(code)) return;
            activeKeys.delete(code);
            canvas.dispatchEvent(createUnityKeyEvent('keyup', code, key, keyCode, 0));
        }
    }

    function dispatchUnityTextChar(ch) {
        const charCode = ch.charCodeAt(0);
        const upper = ch.toUpperCase();
        const isLetter = /^[A-Z]$/.test(upper);
        const isDigit = /^[0-9]$/.test(ch);
        const code = isLetter ? `Key${upper}` : (isDigit ? `Digit${ch}` : (ch === ' ' ? 'Space' : ''));
        const keyCode = isLetter || isDigit || ch === ' ' ? upper.charCodeAt(0) : charCode;
        canvas.dispatchEvent(createUnityKeyEvent('keydown', code, ch, keyCode, 0));
        canvas.dispatchEvent(createUnityKeyEvent('keypress', code, ch, charCode, charCode));
        canvas.dispatchEvent(createUnityKeyEvent('keyup', code, ch, keyCode, 0));
    }

    function getMouseMask() {
        let mask = 0;
        if (activeMouseButtons.has(0)) mask |= 1;
        if (activeMouseButtons.has(2)) mask |= 2;
        return mask;
    }

    function dispatchUnityMouseButton(button, isDown) {
        const rect = canvas.getBoundingClientRect();
        const cx = Math.round(rect.left + rect.width / 2);
        const cy = Math.round(rect.top + rect.height / 2);

        if (isDown) {
            if (activeMouseButtons.has(button)) return;
            activeMouseButtons.add(button);
            try { canvas.focus({ preventScroll: true }); } catch (_) {}
            canvas.dispatchEvent(new MouseEvent('mousedown', {
                button,
                buttons: getMouseMask(),
                clientX: cx,
                clientY: cy,
                screenX: cx,
                screenY: cy,
                bubbles: true,
                cancelable: true,
                view: window
            }));
        } else {
            if (!activeMouseButtons.has(button)) return;
            activeMouseButtons.delete(button);
            canvas.dispatchEvent(new MouseEvent('mouseup', {
                button,
                buttons: getMouseMask(),
                clientX: cx,
                clientY: cy,
                screenX: cx,
                screenY: cy,
                bubbles: true,
                cancelable: true,
                view: window
            }));
            if (button === 0) {
                canvas.dispatchEvent(new MouseEvent('click', {
                    button: 0,
                    buttons: getMouseMask(),
                    clientX: cx,
                    clientY: cy,
                    bubbles: true,
                    cancelable: true,
                    view: window
                }));
            }
        }
    }

    function triggerHaptic() {
        if (navigator.vibrate) {
            try { navigator.vibrate(10); } catch (_) {}
        }
    }

    function stopCanvasLeak(el) {
        ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(evt => {
            el.addEventListener(evt, (e) => {
                e.stopPropagation();
            }, { passive: false });
        });
    }

    // 1. Virtual Joystick (WASD)
    const joystickBase = document.getElementById('mobile-joystick-base');
    const joystickKnob = document.getElementById('mobile-joystick-knob');
    let joystickPointerId = null;
    const wasdMap = [
        { code: 'KeyW', key: 'w', keyCode: 87 },
        { code: 'KeyS', key: 's', keyCode: 83 },
        { code: 'KeyA', key: 'a', keyCode: 65 },
        { code: 'KeyD', key: 'd', keyCode: 68 }
    ];

    function updateJoystick(clientX, clientY) {
        const rect = joystickBase.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const maxRadius = rect.width * 0.36;

        let dx = clientX - centerX;
        let dy = clientY - centerY;
        const dist = Math.hypot(dx, dy);
        if (dist > maxRadius && dist > 0) {
            dx = (dx / dist) * maxRadius;
            dy = (dy / dist) * maxRadius;
        }

        joystickKnob.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;

        const nx = maxRadius > 0 ? dx / maxRadius : 0;
        const ny = maxRadius > 0 ? dy / maxRadius : 0;
        const deadzone = 0.24;

        const desired = {
            KeyW: ny < -deadzone,
            KeyS: ny > deadzone,
            KeyA: nx < -deadzone,
            KeyD: nx > deadzone
        };

        wasdMap.forEach(({ code, key, keyCode }) => {
            dispatchUnityKey(code, key, keyCode, desired[code]);
        });
    }

    function resetJoystick() {
        joystickPointerId = null;
        joystickBase.classList.remove('active');
        joystickKnob.style.transform = 'translate3d(0, 0, 0)';
        wasdMap.forEach(({ code, key, keyCode }) => {
            dispatchUnityKey(code, key, keyCode, false);
        });
    }

    stopCanvasLeak(joystickBase);
    joystickBase.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (joystickPointerId !== null) return;
        joystickPointerId = e.pointerId;
        try { joystickBase.setPointerCapture(e.pointerId); } catch (_) {}
        joystickBase.classList.add('active');
        triggerHaptic();
        updateJoystick(e.clientX, e.clientY);
    });

    joystickBase.addEventListener('pointermove', (e) => {
        if (e.pointerId !== joystickPointerId) return;
        e.preventDefault();
        e.stopPropagation();
        updateJoystick(e.clientX, e.clientY);
    });

    const onJoystickEnd = (e) => {
        if (e.pointerId !== joystickPointerId) return;
        e.preventDefault();
        e.stopPropagation();
        resetJoystick();
    };
    joystickBase.addEventListener('pointerup', onJoystickEnd);
    joystickBase.addEventListener('pointercancel', onJoystickEnd);

    // 2. Toggle Buttons (Sprint & Crouch)
    const toggleButtons = overlay.querySelectorAll('[data-toggle-key]');
    toggleButtons.forEach(btn => {
        stopCanvasLeak(btn);
        const code = btn.getAttribute('data-toggle-key');
        const key = btn.getAttribute('data-key');
        const keyCode = parseInt(btn.getAttribute('data-keycode'), 10);

        btn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const nextState = !btn.classList.contains('active');
            btn.classList.toggle('active', nextState);
            btn.setAttribute('aria-pressed', String(nextState));
            if (code === 'ShiftLeft') {
                joystickBase.classList.toggle('sprinting', nextState);
            }
            triggerHaptic();
            dispatchUnityKey(code, key, keyCode, nextState);
        });
    });

    // 3. Hold/Tap Action & Mouse Buttons
    const holdButtons = overlay.querySelectorAll('[data-code], [data-mouse]');
    holdButtons.forEach(btn => {
        stopCanvasLeak(btn);
        const activePointers = new Set();

        const pressBtn = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (activePointers.has(e.pointerId)) return;
            activePointers.add(e.pointerId);
            try { btn.setPointerCapture(e.pointerId); } catch (_) {}
            btn.classList.add('pressed');
            triggerHaptic();

            if (btn.hasAttribute('data-mouse')) {
                const mouseBtn = parseInt(btn.getAttribute('data-mouse'), 10);
                dispatchUnityMouseButton(mouseBtn, true);
            } else {
                const code = btn.getAttribute('data-code');
                const key = btn.getAttribute('data-key');
                const keyCode = parseInt(btn.getAttribute('data-keycode'), 10);
                dispatchUnityKey(code, key, keyCode, true);
            }
        };

        const releaseBtn = (e) => {
            if (!activePointers.has(e.pointerId)) return;
            e.preventDefault();
            e.stopPropagation();
            activePointers.delete(e.pointerId);
            if (activePointers.size > 0) return;
            btn.classList.remove('pressed');

            if (btn.hasAttribute('data-mouse')) {
                const mouseBtn = parseInt(btn.getAttribute('data-mouse'), 10);
                dispatchUnityMouseButton(mouseBtn, false);
            } else {
                const code = btn.getAttribute('data-code');
                const key = btn.getAttribute('data-key');
                const keyCode = parseInt(btn.getAttribute('data-keycode'), 10);
                dispatchUnityKey(code, key, keyCode, false);
            }
        };

        btn.addEventListener('pointerdown', pressBtn);
        btn.addEventListener('pointerup', releaseBtn);
        btn.addEventListener('pointercancel', releaseBtn);
    });

    // 4. Utility Buttons: Ghost Opacity, Portrait Hint Dismiss, Soft Keyboard Proxy
    const ghostBtn = document.getElementById('btn-mobile-ghost');
    if (ghostBtn) {
        stopCanvasLeak(ghostBtn);
        ghostBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const isGhost = overlay.classList.toggle('ghost-mode');
            ghostBtn.classList.toggle('active', isGhost);
        });
    }

    const dismissRotateBtn = document.getElementById('btn-dismiss-rotate-hint');
    const rotateHint = document.getElementById('mobile-rotate-hint');
    if (dismissRotateBtn && rotateHint) {
        stopCanvasLeak(dismissRotateBtn);
        dismissRotateBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            rotateHint.classList.add('dismissed');
        });
    }

    const keyboardBtn = document.getElementById('btn-mobile-keyboard');
    const keyboardProxy = document.getElementById('mobile-keyboard-proxy');
    if (keyboardBtn && keyboardProxy) {
        stopCanvasLeak(keyboardBtn);
        keyboardBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            keyboardProxy.value = '';
            try {
                keyboardProxy.focus({ preventScroll: true });
            } catch (_) {
                keyboardProxy.focus();
            }
            keyboardBtn.classList.add('active');
        });

        keyboardProxy.addEventListener('blur', () => {
            keyboardBtn.classList.remove('active');
        });

        keyboardProxy.addEventListener('input', () => {
            const val = keyboardProxy.value;
            if (val) {
                for (const ch of val) {
                    dispatchUnityTextChar(ch);
                }
                keyboardProxy.value = '';
            }
        });

        keyboardProxy.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace') {
                canvas.dispatchEvent(createUnityKeyEvent('keydown', 'Backspace', 'Backspace', 8, 0));
                canvas.dispatchEvent(createUnityKeyEvent('keyup', 'Backspace', 'Backspace', 8, 0));
            } else if (e.key === 'Enter') {
                canvas.dispatchEvent(createUnityKeyEvent('keydown', 'Enter', 'Enter', 13, 0));
                canvas.dispatchEvent(createUnityKeyEvent('keypress', 'Enter', 'Enter', 13, 13));
                canvas.dispatchEvent(createUnityKeyEvent('keyup', 'Enter', 'Enter', 13, 0));
                keyboardProxy.blur();
            }
        });
    }

    // Header touch toggle button
    touchToggleBtn.addEventListener('click', () => {
        enabled = !enabled;
        userManualOverride = enabled;
        applyVisibility();
        if (enabled) {
            gameModal.classList.add('mobile-mode');
        } else if (!isTouchCapableDevice()) {
            gameModal.classList.remove('mobile-mode');
        }
    });

    function releaseAllInputs() {
        resetJoystick();
        toggleButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        joystickBase.classList.remove('sprinting');
        holdButtons.forEach(btn => btn.classList.remove('pressed'));

        for (const [code, info] of Array.from(activeKeys.entries())) {
            dispatchUnityKey(code, info.key, info.keyCode, false);
        }
        for (const button of Array.from(activeMouseButtons)) {
            dispatchUnityMouseButton(button, false);
        }
    }

    window.addEventListener('blur', releaseAllInputs);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) releaseAllInputs();
    });

    mobileTouchController = {
        isEnabled: () => enabled,
        syncForDevice: (isMobile) => {
            if (userManualOverride === null) {
                enabled = isMobile;
            }
            applyVisibility();
        },
        releaseAllInputs
    };

    applyVisibility();
}

/* ==========================================================================
   MOBILE ORIENTATION + START FLOW
   Portrait  -> show "Rotate to horizontal" overlay
   Landscape -> show "START GAME" button; tapping starts Unity WebGL
   ========================================================================== */
(function initMobileOrientationFlow() {
    var overlay = document.createElement('div');
    overlay.id = 'mobile-orient-overlay';
    overlay.style.cssText =
        'position:fixed; inset:0; z-index:2000; display:flex; flex-direction:column; ' +
        'align-items:center; justify-content:center; background:#040507; color:#fff; ' +
        'font-family:Outfit, sans-serif; text-align:center; padding:24px;';
    overlay.innerHTML =
        '<div id="rotate-prompt" style="display:none;">' +
        '  <div style="font-size:2rem; font-weight:900; letter-spacing:2px; text-transform:uppercase; margin-bottom:12px;">Rotate to Horizontal</div>' +
        '  <div style="font-size:1rem; color:#95a1b0; margin-bottom:24px;">Turn your device sideways to play</div>' +
        '  <svg width="120" height="120" viewBox="0 0 100 100" style="color:#ffc107;"><path d="M20 30 L80 30 L80 70 L20 70 Z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M50 15 L50 85" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M15 50 L85 50" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>' +
        '</div>' +
        '<div id="start-card" style="display:none;">' +
        '  <div style="font-size:2rem; font-weight:900; letter-spacing:2px; text-transform:uppercase; margin-bottom:12px; color:#ffc107;">Shift At Midnight</div>' +
        '  <button id="btn-start-game" style="padding:18px 44px; font-size:1.25rem; font-weight:800; text-transform:uppercase; letter-spacing:2px; background:#ffc107; color:#000; border:none; border-radius:4px; cursor:pointer; box-shadow:0 0 30px rgba(255,193,7,0.55);">START GAME</button>' +
        '  <div style="font-size:0.8rem; color:#95a1b0; margin-top:16px;">WebGL • 30–50 FPS target • Desktop controls</div>' +
        '</div>';
    document.body.appendChild(overlay);

    var rotatePrompt = document.getElementById('rotate-prompt');
    var startCard = document.getElementById('start-card');
    var startBtn = document.getElementById('btn-start-game');

    function isLandscape() {
        return window.innerWidth > window.innerHeight;
    }

    function updateOrientation() {
        if (isLandscape()) {
            if (rotatePrompt) rotatePrompt.style.display = 'none';
            if (startCard) startCard.style.display = 'block';
        } else {
            if (startCard) startCard.style.display = 'none';
            if (rotatePrompt) rotatePrompt.style.display = 'block';
        }
    }

    window.addEventListener('orientationchange', updateOrientation);
    window.addEventListener('resize', updateOrientation);

    startBtn.addEventListener('click', function () {
        overlay.style.display = 'none';
        openGameModal();
        // Start Unity directly (skip extra mobile continue tap)
        if (!unityInstanceRef && !isUnityLoading) {
            loadUnityWebGLPlayer();
        }
    });

    updateOrientation();
})();

/* ==========================================================================
   MOBILE ENHANCEMENTS: viewport fix, swipe-to-look, audio resume
   ========================================================================== */
(function mobileEnhancements() {
    // Fix 100vh on mobile browsers (address bar shrinks viewport)
    function setVh() {
        document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    }
    setVh();
    window.addEventListener('resize', setVh);
    window.addEventListener('orientationchange', () => setTimeout(setVh, 100));

    // Swipe-to-look on the Unity canvas (mobile touch look around)
    const canvas = document.getElementById('unity-game-canvas');
    if (canvas) {
        let lastX = 0, lastY = 0, active = false;
        const sens = 0.004;

        canvas.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                active = true;
                lastX = e.touches[0].clientX;
                lastY = e.touches[0].clientY;
            }
        }, { passive: false });

        canvas.addEventListener('touchmove', (e) => {
            if (!active || e.touches.length !== 1) return;
            const dx = (e.touches[0].clientX - lastX) * sens;
            const dy = (e.touches[0].clientY - lastY) * sens;
            lastX = e.touches[0].clientX;
            lastY = e.touches[0].clientY;
            // Dispatch synthetic pointer-move so Unity pick up look input
            canvas.dispatchEvent(new CustomEvent('unity-look', { detail: { dx, dy } }));
            e.preventDefault();
        }, { passive: false });

        canvas.addEventListener('touchend', () => { active = false; });
    }

    // Resume audio context on first user gesture (browsers block audio until interacted)
    function resumeAudio() {
        if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (typeof Ctx !== 'undefined') {
                const ctx = new Ctx();
                if (ctx.state === 'suspended') {
                    ctx.resume();
                }
                ctx.close();
            }
        }
    }
    document.addEventListener('pointerdown', resumeAudio, { once: true });
    document.addEventListener('touchstart', resumeAudio, { once: true, passive: true });
})();


