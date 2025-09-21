import React from "react";
import './Hero.css'

import '../../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../../node_modules/bootstrap/dist/js/bootstrap.bundle.js'

function Navbar() {
  const navbar = [
    { id: 1, name: "Home", href: '#' },
    { id: 2, name: "About", href: '#' },
    { id: 3, name: "Service", href: '#' },
    { id: 4, name: "Blog", href: '#' },
    { id: 5, name: "Contact", href: '#' },
  ]

  return (
    <>
      <section>
        <nav className="navbar navbar-expand-md bg-body-tertiary p-4">
          <div className="container-fluid d-flex justify-content-between align-items-center">

          
            <a className="navbar-brand" href="#">
              <img src="/images/logo (6).png" alt="Logo" height="40" />
            </a>

          
            <button
              className="navbar-toggler ms-auto"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
              <ul className="navbar-nav MainH d-flex justify-content-between align-items-center w-50">
                {navbar.map(nav => (
                  <li className="nav-item" key={nav.id}>
                    <a className="nav-link active gp" href={nav.href}>{nav.name}</a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </nav>
      </section>
    </>
  )
}

export default Navbar;
