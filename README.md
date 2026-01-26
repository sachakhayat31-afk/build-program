# BUILD - Programme Musculation PWA

Application web progressive (PWA) pour programme de musculation Push/Pull/Legs.

## 📁 Structure du projet

```
build-program/
├── index.html          # Page de connexion
├── app.html            # Programme complet
├── config.js           # Configuration (mot de passe)
├── manifest.json       # Configuration PWA
├── sw.js              # Service Worker
├── css/
│   └── style.css      # Styles complets
├── js/
│   ├── auth.js        # Authentification
│   └── app.js         # Logique app
└── icons/
    ├── README.md      # Instructions logos
    ├── icon-192.png   # À ajouter
    └── icon-512.png   # À ajouter
```

## 🔧 Configuration

### Changer le mot de passe

Édite `config.js` ligne 13 :

```javascript
PASSWORD: "build2025",  // ← Change ici
```

### Paramètres disponibles

- `SESSION_DAYS`: Durée de connexion (défaut: 7 jours)
- `MAX_ATTEMPTS`: Tentatives avant blocage (défaut: 3)
- `LOCKOUT_MINUTES`: Durée du blocage (défaut: 15 min)

## 📹 Liens vidéos YouTube

18 liens à remplacer dans `app.html` :

| Placeholder | Ligne | Vidéo |
|-------------|-------|-------|
| `WARMUP_PUSH` | 218 | Échauffement Push |
| `DIPS` | 229 | Dips |
| `DEV_MILITAIRE` | 241 | Développé militaire |
| `ECARTE_CABLE` | 253 | Écarté câble |
| `ELEVATIONS_LAT` | 266 | Élévations latérales |
| `MAGIC_TRICEPS` | 278 | Magic Triceps |
| `WARMUP_PULL` | 305 | Échauffement Pull |
| `TRACTIONS` | 316 | Tractions |
| `TIRAGE_HORIZONTAL` | 328 | Tirage horizontal |
| `FACE_PULL` | 339 | Face Pull |
| `BAYESIAN_CURL` | 350 | Bayesian Curl |
| `CURL_MARTEAU` | 361 | Curl marteau |
| `WARMUP_LEGS` | 389 | Échauffement Legs |
| `PRESSE_CUISSES` | 401 | Presse à cuisses |
| `BULGARIAN` | 414 | Bulgarian Split Squat |
| `LEG_CURL` | 427 | Leg curl |
| `HIP_THRUST` | 438 | Hip Thrust |
| `MOLLETS` | 451 | Mollets debout |

**Commande de remplacement rapide :**

```bash
# Exemple : remplacer DIPS par l'URL réelle
sed -i '' 's|https://youtube.com/DIPS|https://youtu.be/VRAIE_URL|g' app.html
```

## 🚀 Déploiement sur Vercel

### Option 1 : Interface web (recommandé)

1. Va sur https://vercel.com/new
2. Clique "Upload"
3. Drag & drop le dossier `build-program`
4. Clique "Deploy"
5. ✅ Site en ligne !

### Option 2 : CLI

```bash
# Installe Vercel CLI
npm install -g vercel

# Déploie
cd build-program
vercel

# Production
vercel --prod
```

## 🌐 Connecter un domaine personnalisé

1. Dashboard Vercel → Projet → Settings → Domains
2. Ajoute ton domaine (ex: `buildprogram.fr`)
3. Vercel te donne les DNS à configurer :
   - Type `A` → `76.76.21.21`
   - Type `CNAME` → `cname.vercel-dns.com`
4. Configure ces DNS chez ton hébergeur (Systeme.io)
5. Attends 10-30 minutes → ✅ Domaine connecté !

## 📱 Tester localement

```bash
# Avec Python (recommandé)
cd build-program
python3 -m http.server 8000

# Avec Node.js
npx serve

# Ouvre : http://localhost:8000
```

## 🔐 Sécurité

- ⚠️ Le système d'authentification est basique (client-side)
- Suffisant pour un usage privé avec un seul client
- Ne convient PAS pour des données sensibles
- Le mot de passe est visible dans `config.js`

## ✅ Checklist déploiement

- [ ] Logos ajoutés (192x192 et 512x512)
- [ ] Mot de passe changé dans config.js
- [ ] 18 URLs YouTube remplacées
- [ ] Test local effectué
- [ ] Déployé sur Vercel
- [ ] Domaine connecté (optionnel)
- [ ] Test sur mobile
- [ ] Installation PWA testée

## 🎨 Personnalisation

### Couleurs principales

```css
--cyan: #00D9FF
--pink: #FF006E
--dark: #0a0015
--purple: #1a0033
```

### Polices

- Titres : Montserrat (700, 900)
- Texte : Inter (400, 600, 700)

## 📞 Support

En cas de problème :
1. Vérifie la console navigateur (F12)
2. Vérifie que tous les fichiers sont bien uploadés
3. Vérifie que les URLs YouTube sont valides
4. Clear cache navigateur

## 🎯 Prochaines étapes

1. **Maintenant** : Ajoute des logos placeholder
2. **Demain** : Client crée vrais logos
3. **Jeudi** : Client tourne vidéos + envoie URLs
4. **Jeudi soir** : Remplace URLs + redéploie
5. **Samedi** : Connecte domaine
6. **Dimanche** : 🎉 LIVE !

---

**Build v1.0** - Créé avec ❤️ pour ton client
