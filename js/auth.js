(function() {
    'use strict';

    const STORAGE_KEY = 'build_auth';
    const ATTEMPTS_KEY = 'build_attempts';
    const LOCKOUT_KEY = 'build_lockout';

    // Hash simple (côté client - sécurité basique mais suffisante pour ce use case)
    function simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString(36);
    }

    // Vérifie si déjà connecté
    function checkExistingSession() {
        const session = localStorage.getItem(STORAGE_KEY);
        if (session) {
            try {
                const data = JSON.parse(session);
                const now = Date.now();
                const maxAge = CONFIG.SESSION_DAYS * 24 * 60 * 60 * 1000;

                if (data.hash === simpleHash(CONFIG.PASSWORD) && (now - data.timestamp) < maxAge) {
                    window.location.href = 'app.html';
                    return true;
                }
            } catch (e) {
                localStorage.removeItem(STORAGE_KEY);
            }
        }
        return false;
    }

    // Vérifie le lockout
    function checkLockout() {
        const lockout = localStorage.getItem(LOCKOUT_KEY);
        if (lockout) {
            const lockoutTime = parseInt(lockout);
            const now = Date.now();
            const lockoutDuration = CONFIG.LOCKOUT_MINUTES * 60 * 1000;

            if (now - lockoutTime < lockoutDuration) {
                const remaining = Math.ceil((lockoutDuration - (now - lockoutTime)) / 60000);
                return remaining;
            } else {
                localStorage.removeItem(LOCKOUT_KEY);
                localStorage.removeItem(ATTEMPTS_KEY);
            }
        }
        return 0;
    }

    // Gère les tentatives
    function getAttempts() {
        return parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0');
    }

    function incrementAttempts() {
        const attempts = getAttempts() + 1;
        localStorage.setItem(ATTEMPTS_KEY, attempts.toString());

        if (attempts >= CONFIG.MAX_ATTEMPTS) {
            localStorage.setItem(LOCKOUT_KEY, Date.now().toString());
        }

        return attempts;
    }

    function resetAttempts() {
        localStorage.removeItem(ATTEMPTS_KEY);
        localStorage.removeItem(LOCKOUT_KEY);
    }

    // Initialisation
    document.addEventListener('DOMContentLoaded', function() {

        // Vérifie session existante
        if (checkExistingSession()) return;

        const form = document.getElementById('loginForm');
        const passwordInput = document.getElementById('password');
        const loginBtn = document.getElementById('loginBtn');
        const errorMsg = document.getElementById('errorMsg');
        const attemptsWarning = document.getElementById('attemptsWarning');

        // Vérifie lockout au chargement
        function updateLockoutUI() {
            const remaining = checkLockout();
            if (remaining > 0) {
                loginBtn.disabled = true;
                passwordInput.disabled = true;
                errorMsg.textContent = `Trop de tentatives. Réessaie dans ${remaining} minute(s).`;

                setTimeout(updateLockoutUI, 60000);
            } else {
                loginBtn.disabled = false;
                passwordInput.disabled = false;

                const attempts = getAttempts();
                if (attempts > 0) {
                    attemptsWarning.textContent = `${CONFIG.MAX_ATTEMPTS - attempts} tentative(s) restante(s)`;
                }
            }
        }

        updateLockoutUI();

        // Gestion du formulaire
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const remaining = checkLockout();
            if (remaining > 0) {
                errorMsg.textContent = `Trop de tentatives. Réessaie dans ${remaining} minute(s).`;
                return;
            }

            const password = passwordInput.value;

            if (password === CONFIG.PASSWORD) {
                // Succès
                resetAttempts();

                const sessionData = {
                    hash: simpleHash(CONFIG.PASSWORD),
                    timestamp: Date.now()
                };

                localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionData));

                loginBtn.textContent = 'Connexion...';
                loginBtn.disabled = true;

                setTimeout(function() {
                    window.location.href = 'app.html';
                }, 500);

            } else {
                // Échec
                const attempts = incrementAttempts();

                if (attempts >= CONFIG.MAX_ATTEMPTS) {
                    errorMsg.textContent = `Trop de tentatives. Réessaie dans ${CONFIG.LOCKOUT_MINUTES} minutes.`;
                    attemptsWarning.textContent = '';
                    updateLockoutUI();
                } else {
                    errorMsg.textContent = 'Mot de passe incorrect';
                    attemptsWarning.textContent = `${CONFIG.MAX_ATTEMPTS - attempts} tentative(s) restante(s)`;
                }

                passwordInput.value = '';
                passwordInput.focus();
            }
        });
    });
})();
