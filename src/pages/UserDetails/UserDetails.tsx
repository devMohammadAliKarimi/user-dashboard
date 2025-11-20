import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Spin, Divider } from "antd";
import { useQuery } from "@tanstack/react-query";
import { fetchUserById } from "../../api/users";
import { useUserStore } from "../../store/userStore";

import {
    MailOutlined,
    PhoneOutlined,
    GlobalOutlined,
    HomeOutlined,
    TeamOutlined,
    ArrowLeftOutlined,
    EditOutlined,
} from "@ant-design/icons";

import EditUserModal from "../../components/EditUserModal";
import type { IUser } from "../../types/user";

const UserDetails: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const addedUsers = useUserStore((s) => s.addedUsers);
    const deleted = useUserStore((s) => s.deletedUserIds);

    const addUser = useUserStore((s) => s.addUser);
    const updateUser = useUserStore((s) => s.updateUser);

    const addedUser = addedUsers.find((u) => String(u.id) === id);

    const { data, isLoading } = useQuery<IUser>({
        queryKey: ["user", id],
        queryFn: () => fetchUserById(id!),
        enabled: !addedUser,
    });

    if (isLoading)
        return (
            <div className="flex justify-center py-10">
                <Spin size="large" />
            </div>
        );

    const user = addedUser ?? data;

    if (!user || deleted.includes(Number(id))) {
        return <div className="p-6 text-lg">User not found</div>;
    }

    const handleSave = (updatedData: Partial<IUser>) => {
        if (!addedUser) {
            addUser({
                ...user,
                ...updatedData,
            });
        } else {
            updateUser(user.id, updatedData);
        }
        setOpen(false);
    };

    return (
        <div className="max-w-3xl mx-auto p-4 w-full">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate(-1)}
                >
                    Back
                </Button>

                <Button
                    icon={<EditOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                >
                    Edit
                </Button>
            </div>

            <Card title={user.name} className="shadow-md rounded-lg">
                <div className="space-y-4 text-base">
                    <div className="flex items-center gap-2">
                        <MailOutlined />
                        <span>{user.email}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <PhoneOutlined />
                        <span>{user.phone}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <GlobalOutlined />
                        <span>{user.website}</span>
                    </div>

                    <Divider />

                    <div className="flex items-center gap-2">
                        <TeamOutlined />
                        <span>{user.company?.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <HomeOutlined />
                        <span>
                            {user.address?.street}, {user.address?.city}
                        </span>
                    </div>
                </div>
            </Card>

            <EditUserModal
                open={open}
                onClose={() => setOpen(false)}
                user={user}
                onSave={handleSave}
            />
        </div>
    );
};

export default UserDetails;
