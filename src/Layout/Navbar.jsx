import { NavLink } from "react-router";

const links = [
  {
    "name": "Home",
    "to": "/",
    "id": "home"
  },
  {
    "name": "About",
    "to": "/about",
    "id": "about"
  },
  {
    "name": "Projects",
    "to": "/projects",
    "id": "projects"
  },
  {
    "name": "Contact",
    "to": "/contact",
    "id": "contact"
  },
]

function Navbar () {
  return (
    <nav className="flex justify-center sticky">
      <div className="flex items-center justify-center w-6xl p-6">
        <NavLink
          to="/"
          className="flex-1 font-display text-white text-3xl"
        >
          AR.
        </NavLink>
        <ul className="flex flex-1 justify-center gap-8">
          {links.map((link) => {
            return (
              <li 
                key={link.id}
                className="font-sans text-gray-400 text-sm"
              >
                <NavLink 
                  to={link.to}
                  className={({isActive}) => isActive ? "underline decoration-[#8FD3F4] decoration-2 underline-offset-6 text-white" : "text-gray-400 hover:text-[#8FD3F4]"}  
                >
                  {link.name}
                </NavLink>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-1 justify-end">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white py-2 px-4 text-sm text-white rounded-2xl"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;