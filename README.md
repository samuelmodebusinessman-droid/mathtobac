# MathToBac 🎓

Réussis tes Maths au Bac malien avec l'IA

## 🚀 Déploiement sur GitHub et Vercel

### Étape 1 : Créer le repository GitHub

1. Va sur [github.com](https://github.com) et connecte-toi
2. Clique sur le bouton **"+"** en haut à droite → **New repository**
3. Nomme le repository : `mathtobac`
4. Choisis **Public** (pour que le site soit visible par tous)
5. Coche "Add a README file" (optionnel)
6. Clique sur **Create repository**

### Étape 2 : Connecter le local au GitHub

Après avoir créé le repository, exécute ces commandes dans ton terminal (dans le dossier du projet) :

```bash
git branch -M main
git remote add origin https://github.com/TON_USERNAME/mathtobac.git
git push -u origin main
```

**Remplace `TON_USERNAME` par ton nom d'utilisateur GitHub**

### Étape 3 : Déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) et connecte-toi avec ton compte GitHub
2. Clique sur **"Add New..."** → **"Project"**
3. Importe le repository `mathtobac` depuis GitHub
4. Vercel détectera automatiquement que c'est un projet Vite
5. Clique sur **Deploy**

**C'est tout !** Ton site sera disponible en quelques secondes à une URL comme : `https://mathtobac.vercel.app`

## 📦 Installation locale

```bash
npm install
npm run dev
```

## 🛠️ Stack technique

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React (icônes)

## 📚 Fonctionnalités

- Analyse de cours de maths (texte, photo, audio, catalogue BKalan)
- Résumés adaptés au programme du Bac malien
- Exercices type Bac malien
- Identification des pièges fréquents
- Quiz interactif
- Tableau de bord avec progression

## 🎨 Séries supportées

TSE, TSExp, TSEco, TSS, TLL, TAL, STI
