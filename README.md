# 🎓 ASIR Academy PWA

> Aprende el currículo oficial del **Ciclo Superior ASIR** con flashcards y quizzes gamificados al estilo Duolingo. Micro-lecciones de 3-5 minutos diseñadas para padres y estudiantes con tiempo limitado.

[![Deploy Status](https://img.shields.io/badge/Deploy-GitHub%20Pages-brightgreen?logo=github)](https://TU_USUARIO.github.io/asir-pwa/)
[![PWA Ready](https://img.shields.io/badge/PWA-Instalable-blueviolet?logo=googlechrome)](https://TU_USUARIO.github.io/asir-pwa/)

---

## ✨ Características

- **Motor Dual**: Flashcards con flip 3D → Quiz gamificado con feedback inmediato
- **Curva de dificultad invertida**: Empieza por Redes (PAR/SRI), luego ISO, BDD, SAD
- **Sistema de vidas**: 5 ❤️ con regeneración automática (1 cada 4 horas)
- **XP y niveles**: Gana puntos, sube de nivel, mantén la racha diaria 🔥
- **Árbol de habilidades**: Desbloqueo progresivo de niveles
- **Offline-first**: Service Worker con Workbox — funciona sin conexión
- **Instalable como app móvil**: PWA con manifest.json

## 📚 Módulos del currículo (Fuente: todofp.es)

| # | Módulo | Dificultad |
|---|--------|------------|
| 1 | 🌐 PAR — Planificación y Admin. de Redes | ⭐⭐⭐⭐⭐ |
| 2 | 🔌 SRI — Servicios de Red e Internet | ⭐⭐⭐⭐ |
| 3 | 💻 ISO — Implantación de Sistemas Operativos | ⭐⭐⭐⭐ |
| 4 | 🗄️ BDD — Gestión de Bases de Datos (ASGBD) | ⭐⭐⭐ |
| 5 | 🔒 SAD — Seguridad y Alta Disponibilidad | ⭐⭐⭐ |
| 6 | 📄 LMSGI — Lenguajes de Marcas | ⭐⭐ |
| 7 | 📋 FOL — Formación y Orientación Laboral | ⭐ |

## 🚀 Desarrollo local

```bash
npm install
npm run dev       # http://localhost:5173/
```

## 📦 Despliegue en GitHub Pages

```bash
# 1. Inicializa git y haz el primer commit
git init && git add . && git commit -m "feat: ASIR Academy PWA v1.0"

# 2. Conecta con tu repositorio de GitHub (sustitúyelo por tu usuario)
git remote add origin https://github.com/TU_USUARIO/asir-pwa.git && git push -u origin main

# 3. Despliega en GitHub Pages (¡gratis!)
npm run deploy
```

> La app quedará pública en: `https://TU_USUARIO.github.io/asir-pwa/`

## 🛠️ Stack

- **Vite 8** + **React 19** + **React Router v7**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **vite-plugin-pwa** + **Workbox** (offline-first)
- **LocalStorage** (persistencia sin backend)
- **gh-pages** (deploy automatizado)

## 📁 Estructura

```
src/
├── components/       ← FlashCard, QuizEngine, ResultScreen, LearningEngine
├── context/          ← GameContext (XP, corazones, progreso)
├── data/             ← asir_curriculum.json
├── hooks/            ← useLocalStorage, useGameEngine
└── pages/            ← HomePage, ModulePage, LevelPage, ...
```

---

*Basado en los Resultados de Aprendizaje oficiales del Ciclo Superior ASIR — todofp.es*
