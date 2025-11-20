export interface IUser {
    id: number;
    name: string;
    email: string;
    phone?: string;
    website?: string;
    company?: { name: string };
    address?: { street?: string; city?: string };
}

export interface IUserStore {
    addedUsers: IUser[];
    deletedUserIds: number[];
    addUser: (user: IUser) => void;
    deleteUser: (id: number) => void;
    updateUser: (id: number, updated: Partial<IUser>) => void;
    clear: () => void;
}
