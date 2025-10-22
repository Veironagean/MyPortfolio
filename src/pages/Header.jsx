import React from "react";

function Header() {
    return (
        <header className="header">
            <h2 className="logo">Veirona Mae Gean</h2>
            <nav>
                <ul>
                    <li><a href="#profile">Profile</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
