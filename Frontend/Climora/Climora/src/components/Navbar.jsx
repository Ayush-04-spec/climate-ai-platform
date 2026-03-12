import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
      <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
      <Link to="/compare" className={location.pathname === '/compare' ? 'active' : ''}>Compare</Link>
      <Link to="/reports" className={location.pathname === '/reports' ? 'active' : ''}>Reports</Link>
      <Link to="/analysis" className={location.pathname === '/analysis' ? 'active' : ''}>Analysis</Link>
    </nav>
  )
}

export default Navbar
