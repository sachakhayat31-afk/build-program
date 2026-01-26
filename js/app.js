(function() {
    'use strict';

    // Vérifie si connecté
    function checkAuth() {
        const session = localStorage.getItem('build_auth');
        if (!session) {
            window.location.href = 'index.html';
            return false;
        }

        try {
            const data = JSON.parse(session);
            const now = Date.now();
            const maxAge = (CONFIG.SESSION_DAYS || 7) * 24 * 60 * 60 * 1000;

            if ((now - data.timestamp) >= maxAge) {
                localStorage.removeItem('build_auth');
                window.location.href = 'index.html';
                return false;
            }
        } catch (e) {
            localStorage.removeItem('build_auth');
            window.location.href = 'index.html';
            return false;
        }

        return true;
    }

    // Navigation mobile
    function initNavigation() {
        const menuBtn = document.getElementById('navMenuBtn');
        const dropdown = document.getElementById('navDropdown');

        if (menuBtn && dropdown) {
            menuBtn.addEventListener('click', function() {
                dropdown.classList.toggle('active');
                menuBtn.textContent = dropdown.classList.contains('active') ? '✕' : '☰';
            });

            // Ferme le menu quand on clique sur un lien
            dropdown.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                    dropdown.classList.remove('active');
                    menuBtn.textContent = '☰';
                });
            });
        }
    }

    // PWA Install
    let deferredPrompt;

    function initPWAInstall() {
        const installBanner = document.getElementById('installBanner');
        const installBtn = document.getElementById('installBtn');
        const dismissBtn = document.getElementById('dismissBtn');

        // Vérifie si déjà installé ou dismissed
        if (localStorage.getItem('pwa_dismissed') || window.matchMedia('(display-mode: standalone)').matches) {
            return;
        }

        window.addEventListener('beforeinstallprompt', function(e) {
            e.preventDefault();
            deferredPrompt = e;

            if (installBanner) {
                installBanner.style.display = 'flex';
            }
        });

        if (installBtn) {
            installBtn.addEventListener('click', async function() {
                if (deferredPrompt) {
                    deferredPrompt.prompt();
                    const result = await deferredPrompt.userChoice;

                    if (result.outcome === 'accepted') {
                        installBanner.style.display = 'none';
                    }

                    deferredPrompt = null;
                }
            });
        }

        if (dismissBtn) {
            dismissBtn.addEventListener('click', function() {
                installBanner.style.display = 'none';
                localStorage.setItem('pwa_dismissed', 'true');
            });
        }
    }

    // Service Worker
    function initServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js')
                .then(function(registration) {
                    console.log('SW registered:', registration.scope);
                })
                .catch(function(error) {
                    console.log('SW registration failed:', error);
                });
        }
    }

    // Init
    document.addEventListener('DOMContentLoaded', function() {
        if (checkAuth()) {
            initNavigation();
            initPWAInstall();
            initServiceWorker();
        }
    });
})();
