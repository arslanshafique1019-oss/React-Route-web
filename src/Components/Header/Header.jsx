import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../../Images/Logo.png'

function Header() {
  return (
    <header className="dark:bg-gray-800 text-white ">
      <nav className="mx-auto max-w-7xl px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between text-white">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={Logo} className="h-8" alt="Logo" />
            <span className="text-xl font-semibold text-white">
              Sheer Driving <b>Pleasure</b>
            </span>
          </Link>

          {/* Navigation Links */}
          <ul className="hidden lg:flex items-center gap-8 font-medium">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? 'text-[#48cae4]'
                    : 'text-white hover:text-[#48cae4]'
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/company"
                className={({ isActive }) =>
                  isActive
                    ? 'text-[#48cae4]'
                    : 'text-white hover:text-[#48cae4]'
                }
              >
                Company
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/showroom"
                className={({ isActive }) =>
                  isActive
                    ? 'text-[#48cae4]'
                    : 'text-white hover:text-[#48cae4]'
                }
              >
                Showroom
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? 'text-[#48cae4]'
                    : 'text-white hover:text-[#48cae4]'
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-white hover:text-[#48cae4] mr-3"
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className="text-sm font-medium text-white bg-[#0077b6] px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Get started
            </Link>
          </div>

        </div>
      </nav>
    </header>
  )
}

export default Header
