# Composants Layout

Ces composants définissent la structure générale des pages.

## Navbar.jsx
**Barre de navigation principale**

### Fonctionnalités :
- Logo "ReserveQ" cliquable (retour à l'accueil)
- Liens de navigation : Accueil, Réserver, Connexion
- Bouton d'inscription mis en évidence
- Position sticky (reste visible en scrollant)

### Responsive :
- Sur mobile, seuls le logo, le lien Connexion et le bouton S'inscrire sont visibles
- Les autres liens sont masqués pour économiser l'espace

---

## Footer.jsx
**Pied de page**

### Sections :
1. **À propos** - Nom et description du service
2. **Navigation** - Liens vers toutes les pages principales
3. **Contact** - Email et téléphone

### Fonctionnalités :
- Copyright dynamique (année actuelle)
- Liens cliquables vers toutes les pages
- Design en grille responsive

### Responsive :
- Sur desktop : 3 colonnes (2fr 1fr 1fr)
- Sur mobile : 1 colonne empilée
