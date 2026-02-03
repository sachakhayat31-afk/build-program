// ============================================
// CONFIGURATION BUILD
// ============================================
// Pour changer le mot de passe :
// 1. Modifie le texte entre guillemets ci-dessous
// 2. Sauvegarde le fichier
// 3. Re-déploie sur Vercel (tape "vercel --prod" dans le terminal)
// ============================================

const CONFIG = {

    // ⬇️ CHANGE LE MOT DE PASSE ICI ⬇️
    PASSWORD: "kratosvirtus@",

    // Durée de connexion (en jours) avant de redemander le mot de passe
    SESSION_DAYS: 7,

    // Nombre de tentatives avant blocage
    MAX_ATTEMPTS: 3,

    // Durée du blocage (en minutes)
    LOCKOUT_MINUTES: 15

};
