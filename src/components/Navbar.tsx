import { useState } from 'react';

interface NavbarProps {
    onMusicToggle: () => void;
    isMusicPlaying: boolean;
}

const Navbar = ({ onMusicToggle, isMusicPlaying }: NavbarProps) => {
    const [, setHovered] = useState('');

    return (
        <nav className="navbar">
            <a href="#" className="navbar-logo">
                <span className="heart-dot">♥</span>
                Us.
            </a>

            <ul className="navbar-links">
                <li>
                    <a
                        href="#memory-lane"
                        onMouseEnter={() => setHovered('album')}
                        onMouseLeave={() => setHovered('')}
                    >
                        Our Album
                    </a>
                </li>
                <li>
                    <a
                        href="#love-letter"
                        onMouseEnter={() => setHovered('letter')}
                        onMouseLeave={() => setHovered('')}
                    >
                        My Letter
                    </a>
                </li>
            </ul>

            <button
                className={`music-toggle ${isMusicPlaying ? 'playing' : ''}`}
                onClick={onMusicToggle}
                aria-label="Toggle music"
            >
                {isMusicPlaying ? '♫' : '♪'}
            </button>
        </nav>
    );
};

export default Navbar;
