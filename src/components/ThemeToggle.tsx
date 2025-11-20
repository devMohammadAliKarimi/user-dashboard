import React from 'react'
import { Switch } from 'antd';
import { useThemeStore } from '../store/themeStore';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <div>
            <Switch
                checked={theme === "dark"}
                onChange={toggleTheme}
                checkedChildren="🌙"
                unCheckedChildren="☀️"
            />
        </div>
    );
}

export default ThemeToggle