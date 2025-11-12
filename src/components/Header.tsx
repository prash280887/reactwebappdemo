import React from "react";
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
    return(
        <div>
            <nav style={{ padding: '1rem', background: '#eee' }}>
                <Link to="/home" style={{ marginRight: '1rem' }}>Home</Link>
                <Link to="/aboutus" style={{ marginRight: '1rem' }}>AboutUs</Link>
            </nav>
        </div>
    ); 
}

export default Header;
