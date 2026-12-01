# Personal Portfolio (React.js)

A modern, responsive personal portfolio website migrated and rebuilt from static **HTML/CSS** to **React.js** for better performance, scalability, and maintainable component-based architecture.

## 🚀 Key Improvements in the Migration
- **Component-Based Architecture:** Refactored monolithic HTML pages into reusable, modular React components (Navbar, Hero, About, Projects, Contact, Footer).
- **Dynamic Rendering:** Mapped project cards and skills dynamically from structured data arrays instead of hardcoded HTML blocks.
- **State Management & Interactivity:** Added interactive UI states (mobile navigation menu, project filtering, form handling) using React Hooks (`useState`, `useEffect`).
- **Improved Maintainability & Scalability:** Organized codebase into clean folders (`components`, `assets`, `data`, `styles`) for easier future updates.
- **Responsive Design:** Preserved and enhanced cross-device responsiveness across mobile, tablet, and desktop screens.

## 🛠️ Built With
- **React.js**
- **JavaScript (ES6+)**
- **CSS3 / Flexbox & Grid** *(or Tailwind CSS / CSS Modules - عدّلها حسب ما استخدمت)*
- **Vite / Create React App** *(عدّلها حسب أداة البناء)*

## 📂 Project Structure
```text
src/
├── assets/        # Images, icons, and resume PDF
├── components/    # Reusable UI components
├── data/          # Static data for projects, skills, and social links
├── App.jsx        # Main application component
└── main.jsx       # Entry point
