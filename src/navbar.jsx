import {useNavigate} from 'react-router-dom';
import './navbar.css'
function navbar() {
    const navigate = useNavigate();
    return (
        <div id="navbar">
            <nav className="navbar">
                <ul>
                    <button id="Home" onClick={() => navigate('/home')}>Home</button>
                    <button id="About" onClick={() => navigate('/about')}>About</button>
                    <button id="Location" onClick={() => navigate('/location')}>Location</button>
                </ul>
            </nav>
        </div>
    )
}
export default navbar;