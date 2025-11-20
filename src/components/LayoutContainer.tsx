import React from 'react'
import ThemeToggle from './ThemeToggle'
import type { ILayoutContainerProps } from '../types'

const LayoutContainer: React.FC<ILayoutContainerProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-white dark:bg-gray-900 text-black dark:text-white transition-colors">

            <div className="p-4 flex justify-end">
                <ThemeToggle />
            </div>

            <div className="p-4">
                {children}
            </div>
        </div>
    );
};



export default LayoutContainer;