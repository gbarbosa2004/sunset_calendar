import React, { useEffect, useState } from 'react';
import '../styles/ThemeSwitcher.css';

const THEMES = [
    { id: 'dark-plus', name: 'Dark+' },
    { id: 'light-plus', name: 'Light+' },
    { id: 'solarized-light', name: 'Solarized Light' },
    { id: 'abyss', name: 'Abyss' },
    { id: 'monokai', name: 'Monokai' },
    { id: 'kimbie-dark', name: 'Kimbie Dark' },
    { id: 'retro', name: 'Retro 8-bit' },
    { id: 'elegant', name: 'Elegant' },
    { id: 'cyberpunk', name: 'Cyberpunk' },
    { id: 'sunset', name: 'Sunset Vibes' },
    { id: 'industrial', name: 'Industrial' },
];

const ThemeSwitcher: React.FC = () => {
    const [currentTheme, setCurrentTheme] = useState('dark-plus');

    useEffect(() => {
        // Load saved theme
        const saved = localStorage.getItem('app-theme');
        if (saved) {
            setCurrentTheme(saved);
            document.body.setAttribute('data-theme', saved);
        }
    }, []);

    const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        setCurrentTheme(val);
        document.body.setAttribute('data-theme', val);
        localStorage.setItem('app-theme', val);
    };

    return (
        <div className="theme-switcher">
            <label htmlFor="theme-select">Theme: </label>
            <select id="theme-select" value={currentTheme} onChange={handleThemeChange}>
                {THEMES.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                ))}
            </select>
        </div>
    );
};

export default ThemeSwitcher;
