import { Link } from "react-router-dom";
import "../css/NavBar.css"
function NavBar()
{
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">Movies4All</Link>
        </div>
        <div className="navbar-link">
            <Link to="/" className="nav-link" style={{marginRight:'10px'}}>Home</Link>
            <Link to="/favorites" className="nav-link">Favorites</Link>
        </div>
    </nav>
}
export default NavBar