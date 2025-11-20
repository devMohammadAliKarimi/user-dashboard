import axios from "axios";
import type { IUser } from "../types/user";

const baseUrl = import.meta.env.VITE_API_URL;

export const fetchUsers = async (): Promise<IUser[]> => {
    const { data } = await axios.get<IUser[]>(`${baseUrl}/users`);
    return data;
};

export const fetchUserById = async (id: string | number): Promise<IUser> => {
    const { data } = await axios.get<IUser>(`${baseUrl}/users/${id}`);
    return data;
};
