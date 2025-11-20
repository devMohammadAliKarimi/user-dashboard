import React from 'react'
import { Form, Input, Modal } from 'antd';
import type { IUser } from '../types/user';
import { useUserStore } from '../store/userStore';
import type { IAddUserModalProps } from '../types';
import { UserOutlined, MailOutlined, PhoneOutlined, GlobalOutlined } from "@ant-design/icons"

const AddUserModal: React.FC<IAddUserModalProps> = ({ open, onClose, lastId }) => {
    const addUser = useUserStore(s => s.addUser);
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(values => {
            const newUser: IUser = {
                id: lastId + 1,
                name: values.name,
                email: values.email,
                phone: values.phone || "",
                website: values.website || "",
            };
            addUser(newUser);
            form.resetFields();
            onClose();
        });
    };

    return (
        <Modal title="Add User" open={open} onOk={handleOk} onCancel={onClose}>
            <Form form={form} layout="vertical" initialValues={{}}>
                <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                    <Input
                        placeholder="name"
                        prefix={<UserOutlined />}
                    />
                </Form.Item>
                <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
                    <Input
                        placeholder="email"
                        prefix={<MailOutlined />}
                    />
                </Form.Item>
                <Form.Item name="phone" label="Phone">
                    <Input
                        placeholder="phone"
                        prefix={<PhoneOutlined />}
                    />
                </Form.Item>
                <Form.Item name="website" label="Website">
                    <Input
                        placeholder="website"
                        prefix={<GlobalOutlined />}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default AddUserModal;