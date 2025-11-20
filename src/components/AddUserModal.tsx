import React from 'react'
import { Form, Input, Modal, message } from 'antd';
import type { IUser } from '../types/user';
import { useUserStore } from '../store/userStore';
import type { IAddUserModalProps } from '../types';
import { UserOutlined, MailOutlined, PhoneOutlined, GlobalOutlined } from "@ant-design/icons"

const AddUserModal: React.FC<IAddUserModalProps> = ({ open, onClose, lastId }) => {
    const addUser = useUserStore(s => s.addUser);
    const [form] = Form.useForm();
    const [messageApi, contextHolder] = message.useMessage();

    const handleOk = () => {
        form.validateFields()
            .then(values => {
                const newUser: IUser = {
                    id: lastId + 1,
                    name: values.name,
                    email: values.email,
                    phone: values.phone || "",
                    website: values.website || "",
                };

                addUser(newUser);
                messageApi.success("User added successfully!");

                form.resetFields();
                onClose();
            })
            .catch(() => {
                messageApi.error("Please fill required fields correctly.");
            });
    };

    return (
        <>
            {contextHolder}
            <Modal
                title="Add User"
                open={open}
                onOk={handleOk}
                onCancel={onClose}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[{ required: true, message: "Name is required" }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="Name" />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                            { required: true, message: "Email is required" },
                            { type: "email", message: "Invalid email format" }
                        ]}
                    >
                        <Input prefix={<MailOutlined />} placeholder="Email" />
                    </Form.Item>

                    <Form.Item name="phone" label="Phone">
                        <Input prefix={<PhoneOutlined />} placeholder="Phone" />
                    </Form.Item>

                    <Form.Item name="website" label="Website">
                        <Input prefix={<GlobalOutlined />} placeholder="Website" />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default AddUserModal;