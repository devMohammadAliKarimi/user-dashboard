import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Button,
    Card,
    List,
    Popconfirm,
    Space,
    Skeleton,
    Pagination,
} from "antd";
import { EyeOutlined, DeleteOutlined, UserAddOutlined } from "@ant-design/icons";
import { useUsers } from "../../hooks/useUsers";
import { useUserStore } from "../../store/userStore";
import SearchBar from "../../components/SearchBar";
import AddUserModal from "../../components/AddUserModal";

const UserList: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);

    const { users, isLoading } = useUsers(search);
    const deleteUser = useUserStore((s) => s.deleteUser);
    const added = useUserStore((s) => s.addedUsers);

    const maxId = useMemo(() => {
        const apiMax = users.length ? Math.max(...users.map((u) => u.id)) : 0;
        const addedMax = added.length ? Math.max(...added.map((u) => u.id)) : 0;
        return Math.max(apiMax, addedMax, 0);
    }, [users, added]);

    const paginatedUsers = useMemo(() => {
        const start = (page - 1) * pageSize;
        return users.slice(start, start + pageSize);
    }, [users, page, pageSize]);

    return (
        <div className="flex justify-center">
            <div className="p-4 w-full md:w-4/5 lg:w-2/3">

                {/* Header */}
                <Space direction="vertical" className="w-full mb-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold">Users</h1>

                        <Button
                            type="primary"
                            icon={<UserAddOutlined />}
                            onClick={() => setOpen(true)}
                        >
                            Add User
                        </Button>
                    </div>

                    <SearchBar
                        value={search}
                        onChange={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                    />
                </Space>

                {/* Skeleton */}
                {isLoading ? (
                    <Card className="shadow-sm w-full p-4 space-y-4">
                        {Array.from({ length: 6 }).map((_i, idx) => (
                            <Skeleton
                                key={idx}
                                active
                                title
                                paragraph={{ rows: 1 }}
                            />
                        ))}
                    </Card>
                ) : (
                    <Card className="shadow-sm w-full mt-2">
                        <List
                            itemLayout="horizontal"
                            dataSource={paginatedUsers}
                            renderItem={(item) => (
                                <List.Item
                                    className="py-3"
                                    actions={[
                                        <Link key="view" to={`/user/${item.id}`}>
                                            <Button
                                                type="text"
                                                icon={<EyeOutlined />}
                                            />
                                        </Link>,

                                        <Popconfirm
                                            key="delete"
                                            title="Delete this user?"
                                            onConfirm={() => deleteUser(item.id)}
                                        >
                                            <Button
                                                type="text"
                                                danger
                                                icon={<DeleteOutlined />}
                                            />
                                        </Popconfirm>,
                                    ]}
                                >
                                    <List.Item.Meta
                                        title={
                                            <div className="font-semibold text-lg">
                                                {item.name}
                                            </div>
                                        }
                                        description={
                                            <div className="text-gray-600 dark:text-gray-300">
                                                {item.email} — {item.company?.name}
                                            </div>
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                        <Pagination
                            current={page}
                            total={users.length}
                            pageSize={pageSize}
                            showSizeChanger
                            onChange={(page, size) => {
                                setPage(page);
                                setPageSize(size);
                            }}
                            className="flex justify-center mt-4"
                        />
                    </Card>
                )}

                <AddUserModal
                    open={open}
                    onClose={() => setOpen(false)}
                    lastId={maxId}
                />
            </div>
        </div>
    );
};

export default UserList;
