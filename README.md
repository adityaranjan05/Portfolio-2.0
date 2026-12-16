# Portfolio 2.0

A personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **React Router**.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Project Structure

```text
src/
├── Layout/
│   ├── MainLayout.jsx   # Shared page shell (Navbar, Outlet, Footer)
│   ├── Navbar.jsx       # Site navigation
│   └── Footer.jsx       # Site footer
├── Pages/
│   ├── Home.jsx         # Landing page
│   ├── About.jsx        # About me & skills
│   ├── Projects.jsx     # Featured projects
│   └── Contact.jsx      # Contact information / form
├── assets/              # Static images and SVGs
├── App.jsx              # Root component with RouterProvider
├── router.jsx           # Application routes
├── index.css            # Tailwind CSS entry
└── main.jsx             # React DOM entry point
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/[your-username]/[your-repo].git

# Navigate into the project directory
cd "Portfolio 2.0"

# Install dependencies
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server with HMR |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Locally previews the production build |
| `npm run lint` | Runs ESLint across the project |

## Features (Planned / In Progress)

- [ ] Responsive navigation bar and footer
- [ ] Home hero section
- [ ] About page with bio and tech stack
- [ ] Projects showcase with live/repo links
- [ ] Contact page
- [ ] Custom 404 page

## Author

**[Aditya Ranjan Sinha]**
- GitHub: [@adityaranjan05](https://github.com/adityaranjan05)
- LinkedIn: [Aditya Ranjan Sinha](https://linkedin.com/in/adityaranjansinha)
