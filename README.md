# CRUD in React (Vite)

A simple CRUD (Create, Read, Update, Delete) example built with React and Vite. This project demonstrates a minimal single-page application with routes for Home, Create, and Edit pages.

## Features
- Create, read, update, and delete items (client-side example)
- Built with React (JSX) and Vite for fast development
- Simple routing and components structure

## Tech Stack
- React (with JSX)
- Vite
- CSS for basic styling

## Quick Start

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

## Project Structure

- public/
- src/
  - App.css
  - App.jsx
  - index.css
  - main.jsx
  - assets/
  - Components/
    - Footer.jsx
    - Navbar.jsx
  - pages/
    - Home.jsx
    - Create.jsx
    - Edit.jsx
    - PageNotFound.jsx

## Routing / Pages
- Home: list or overview of items
- Create: form to add a new item
- Edit: form to edit an existing item
- PageNotFound: fallback route for unknown URLs

## Notes
- This project is intended as a learning/demo app. Data persistence (backend or local storage) may not be implemented — check the page components to see how state is handled.
- Feel free to extend with an API, validation, or persistent storage.

## Contributing
1. Fork the repo
2. Create a branch for your feature: `git checkout -b feature/name`
3. Commit your changes: `git commit -m "feat: add feature"`
4. Push to your branch and open a PR

## License
This project is provided as-is for learning purposes.
