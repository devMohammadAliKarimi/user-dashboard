import React, { useEffect } from "react";
import { Modal, Form, Input, Button, message } from "antd";
import {
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    GlobalOutlined,
    TeamOutlined,
    HomeOutlined,
} from "@ant-design/icons";
import type { IEditUserModalProps } from "../types";

const EditUserModal: React.FC<IEditUserModalProps> = ({ open, onClose, user, onSave }) => {
    const [form] = Form.useForm();
    const [messageApi, contextHolder] = message.useMessage();

    useEffect(() => {
        if (open && user) {
            form.setFieldsValue({
                name: user.name,
                email: user.email,
                phone: user.phone,
                website: user.website,
                company: user.company?.name,
                street: user.address?.street,
                city: user.address?.city,
            });
        }
    }, [open, user, form]);

    const handleSubmit = (values: any) => {
        try {
            onSave({
                name: values.name,
                email: values.email,
                phone: values.phone,
                website: values.website,
                company: { name: values.company },
                address: {
                    street: values.street,
                    city: values.city,
                },
            });
            messageApi.success("User updated successfully!");
            onClose();
        } catch {
            messageApi.error("Failed to update user");
        }
    };

    return (
        <>
            {contextHolder}
            <Modal
                open={open}
                onCancel={onClose}
                title="Edit User"
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    size="large"
                >
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[{ required: true }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="Full Name" />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                            { required: true },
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

                    <Form.Item
                        name="company"
                        label="Company"
                        rules={[{ required: true }]}
                    >
                        <Input prefix={<TeamOutlined />} placeholder="Company" />
                    </Form.Item>

                    <Form.Item name="street" label="Street">
                        <Input prefix={<HomeOutlined />} placeholder="Street" />
                    </Form.Item>

                    <Form.Item name="city" label="City">
                        <Input prefix={<HomeOutlined />} placeholder="City" />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" className="w-full mt-2">
                        Save Changes
                    </Button>
                </Form>
            </Modal>
        </>
    );
};

export default EditUserModal;