import { NavLink } from 'react-router'

function Navbar() {
  return (
  <header className="header">
        <NavLink to ="/">Home</NavLink>
        <NavLink to ="/Cars">Cars</NavLink>
      </header>
  )
}

export default Navbar