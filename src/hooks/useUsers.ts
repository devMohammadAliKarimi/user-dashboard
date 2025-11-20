import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/users";
import { useUserStore } from "../store/userStore";
import type { IUser } from "../types/user";

export const useUsers = (search = "") => {
    const { data, isLoading, isError } = useQuery<IUser[]>({
        queryKey: ["users"],
        queryFn: fetchUsers,
        staleTime: 1000 * 60 * 2,
    });

    const added = useUserStore((s) => s.addedUsers);
    const deleted = useUserStore((s) => s.deletedUserIds);

    const apiUsers: IUser[] = data ?? [];

    const all: IUser[] = mergeUsers(apiUsers, added, deleted);

    const q = search.trim().toLowerCase();
    const filtered = q
        ? all.filter((u) =>
            (u.name + " " + u.email).toLowerCase().includes(q)
        )
        : all;

    return { users: filtered, isLoading, isError };
};

function mergeUsers(apiUsers: IUser[], added: IUser[], deleted: number[]) {
    const filteredApi = apiUsers.filter((u) => !deleted.includes(u.id));
    return [...added, ...filteredApi];
}
