import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, DatePicker, Button, Space } from 'antd';
import { ModalFormProps } from '../../types/tableTypes';
import dayjs from 'dayjs';

const ModalForm: React.FC<ModalFormProps> = ({ 
    isOpen, 
    editingItem, 
    onCancel, 
    onSave 
}) => {
    const [form] = Form.useForm();
    useEffect(() => {
        if (isOpen && editingItem) {
            form.setFieldsValue({
                name: editingItem.name,
                date: dayjs(editingItem.date),
                value: editingItem.value
            });
        } else if (isOpen) {
            form.resetFields();
        }
    }, [isOpen, editingItem, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            onSave(values);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };
    const handleCancel = () => {
        form.resetFields();
        onCancel();
    };

    return (
        <Modal
            title={editingItem ? 'Редактирование записи' : 'Добавление записи'}
            open={isOpen}
            onCancel={handleCancel}
            footer={null}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                autoComplete="off"
            >
                <Form.Item
                    label="Имя"
                    name="name"
                    rules={[{ required: true, message: 'Пожалуйста, введите имя' }]}
                >
                    <Input placeholder="Введите имя" />
                </Form.Item>
                <Form.Item
                    label="Дата"
                    name="date"
                    rules={[{ required: true, message: 'Пожалуйста, выберите дату' }]}
                >
                    <DatePicker format="DD.MM.YYYY" />
                </Form.Item>
                <Form.Item
                    label="Числовое значение"
                    name="value"
                    rules={[{ required: true, message: 'Пожалуйста, введите числовое значение' }]}
                >
                    <InputNumber min={0} />
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button onClick={handleCancel}>
                            Отмена
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingItem ? 'Обновить' : 'Добавить'}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ModalForm;