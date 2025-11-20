import type { ReactNode } from "react";
import type { IUser } from "./user";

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

export interface IEditUserModalProps {
    open: boolean;
    onClose: () => void;
    user: IUser;
    onSave: (data: Partial<IUser>) => void;
}