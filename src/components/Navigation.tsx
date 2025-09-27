import { NavLink } from 'react-router-dom';
import '../App.css';

function Navigation() {
  return (
    <nav className="navigation">
      <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        Calculateur de Valeur Future
      </NavLink>
      <NavLink to="/annual-rate" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        Calculateur de Taux Annuel
      </NavLink>
    </nav>
  );
}

export default Navigation;
