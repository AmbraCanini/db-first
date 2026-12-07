import { NavLink } from 'react-router'

function Navbar() {
  return (
  <nav className="navbar">
        <NavLink to ="/">Home</NavLink>
        <NavLink to ="/Cars">Cars</NavLink>
      </nav>
  )
}

export default Navbar