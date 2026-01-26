#!/bin/bash

# Script pour remplacer les URLs YouTube dans app.html
# Usage: ./update-videos.sh

echo "🎬 Remplacement des URLs YouTube dans app.html"
echo "================================================"
echo ""
echo "Colle les 18 URLs YouTube dans l'ordre ci-dessous."
echo "Appuie sur ENTER après chaque URL."
echo ""

# Tableau des placeholders
declare -a placeholders=(
    "WARMUP_PUSH"
    "DIPS"
    "DEV_MILITAIRE"
    "ECARTE_CABLE"
    "ELEVATIONS_LAT"
    "MAGIC_TRICEPS"
    "WARMUP_PULL"
    "TRACTIONS"
    "TIRAGE_HORIZONTAL"
    "FACE_PULL"
    "BAYESIAN_CURL"
    "CURL_MARTEAU"
    "WARMUP_LEGS"
    "PRESSE_CUISSES"
    "BULGARIAN"
    "LEG_CURL"
    "HIP_THRUST"
    "MOLLETS"
)

declare -a descriptions=(
    "Échauffement PUSH"
    "Dips"
    "Développé militaire haltères"
    "Écarté câble assis"
    "Élévations latérales poulie"
    "Magic Triceps"
    "Échauffement PULL"
    "Tractions"
    "Tirage horizontal supination"
    "Face Pull"
    "Bayesian Curl"
    "Curl marteau"
    "Échauffement LEGS"
    "Presse à cuisses"
    "Bulgarian Split Squat"
    "Leg curl assis"
    "Hip Thrust machine"
    "Mollets debout"
)

declare -a urls=()

# Collecte les URLs
for i in "${!placeholders[@]}"; do
    echo "[$((i+1))/18] ${descriptions[$i]}:"
    read -p "URL YouTube: " url
    urls+=("$url")
    echo ""
done

echo ""
echo "🔄 Remplacement en cours..."
echo ""

# Backup de app.html
cp app.html app.html.backup
echo "✅ Backup créé: app.html.backup"

# Remplace chaque URL
for i in "${!placeholders[@]}"; do
    placeholder="${placeholders[$i]}"
    url="${urls[$i]}"

    if [[ ! -z "$url" ]]; then
        sed -i '' "s|https://youtube.com/${placeholder}|${url}|g" app.html
        echo "✅ ${descriptions[$i]} → ${url:0:50}..."
    else
        echo "⚠️  ${descriptions[$i]} → Aucune URL (ignoré)"
    fi
done

echo ""
echo "✅ Remplacement terminé !"
echo ""
echo "📝 Vérifie les changements:"
echo "   grep 'youtube.com' app.html"
echo ""
echo "🚀 Si tout est OK, déploie:"
echo "   vercel --prod"
echo ""
echo "🔙 Pour revenir en arrière:"
echo "   mv app.html.backup app.html"
echo ""
