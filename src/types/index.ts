import type { ReactNode } from "react";

export interface ILayoutContainerProps {
    children: ReactNode
}

export type Theme = "light" | "dark";

export interface IThemeStore {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (t: Theme) => void;
}

export interface ISearchBarProps {
    value: string;
    onChange: (v: string) => void;
}

export interface IAddUserModalProps {
    open: boolean;
    lastId: number;
    onClose: () => void;
}