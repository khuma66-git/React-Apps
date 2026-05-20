import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar bg-body-tertiary ">
  <div className="container">
    <a className="navbar-brand text-navy fw-bold fs-4">iTask</a>
    <form className="d-flex fs-6" role="search">
      <input className="form-control me-2 fs-6" type="search" placeholder="Search" aria-label="Search"/>
      <button className="btn btn-outline-success fs-6" type="submit">Search</button>
    </form>
  </div>
</nav>
  )
}

export default Navbar
