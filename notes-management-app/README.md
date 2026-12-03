# NoteNest — Notes Management Application

A responsive Notes Management Application built with **React.js, Vite, JavaScript, React Router, and CSS**. Create, browse, search, edit, pin, and delete notes. Notes are saved in the browser with Local Storage, so they remain after refreshing the page.

## Features

- Create, view, edit, and delete notes
- Search notes by title or content
- Pin important notes
- Filter notes by All Notes and Pinned
- Local Storage persistence
- Reusable components and a custom `useLocalStorage` hook
- React Router pages for Home, Create Note, and Edit Note
- Responsive layout for desktop, tablet, and mobile
- Friendly empty states and delete confirmation

## Requirements

- Node.js 18 or newer
- npm
- VS Code (recommended)

## Run locally

1. Extract the ZIP file.
2. Open the `notes-management-app` folder in VS Code.
3. Open the VS Code terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

The optimized website is generated in the `dist` folder.

## Project structure

```text
notes-management-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   ├── SearchBar.jsx
│   │   └── Sidebar.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── NoteEditor.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Technologies

- React.js and React Hooks (`useState`, `useMemo`, `useEffect`)
- React Router DOM
- Vite
- JavaScript (ES6+)
- HTML5 and CSS3
- Browser Local Storage
- Lucide React icons

## Notes about data

Notes are stored only in the current browser's Local Storage. Clearing browser site data or using another browser/device will not transfer the notes. This project does not require a backend or account.

## GitHub submission

Create a new public GitHub repository named `notes-management-app`. In the project folder terminal, run:

```bash
git init
git add .
git commit -m "Build Notes Management App with React and Vite"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/notes-management-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If GitHub already created a README in the repository, create an empty repository instead to avoid an initial push conflict.


### Design
- Colorful pastel interface with a responsive dashboard, gradient welcome banner, and softly colored note cards.


## Visual theme
This version uses a dark charcoal workspace inspired by the supplied reference, with bright orange, yellow, lavender, sky-blue, and green note cards. The layout adapts for mobile screens.

## Add your submission links
After creating the GitHub repository and publishing your LinkedIn post, update the URLs in `src/components/ProjectLinks.jsx` and replace the temporary links shown in the dashboard.
