import React from 'react';
import { Table, Button, Space, Tag, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType, TableProps } from 'antd/es/table';
import { TableComponentProps, DataItem } from '../../types/tableTypes';
import dayjs from 'dayjs';

const TableComponent: React.FC<TableComponentProps> = ({ data, onEdit, onDelete }) => {
    const handleTableChange: TableProps<DataItem>['onChange'] = 
        (pagination, filters, sorter, extra) => {
            if (extra.action === 'sort') {
                message.info('Данные отсортированы');
            }
        };

    const columns: ColumnsType<DataItem> = [
        {
            title: 'Имя',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            sortDirections: ['ascend', 'descend'],
        },
        {
            title: 'Дата',
            dataIndex: 'date',
            key: 'date',
            sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
            sortDirections: ['ascend', 'descend'],
            render: (date: string) => dayjs(date).format('DD.MM.YYYY')
        },
        {
            title: 'Числовое значение',
            dataIndex: 'value',
            key: 'value',
            sorter: (a, b) => a.value - b.value,
            sortDirections: ['ascend', 'descend'],
            render: (value: number) => <Tag color="blue">{value}</Tag>
        },
        {
            title: 'Действия',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                <Button 
                    type="primary" 
                    icon={<EditOutlined />} 
                    size="small"
                    onClick={() => onEdit(record)}
                >
                    Редактировать
                </Button>
                <Button 
                    danger 
                    icon={<DeleteOutlined />} 
                    size="small"
                    onClick={() => onDelete(record.id)}
                >
                    Удалить
                </Button>
                </Space>
            ),
        },
    ];
    return (
            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                onChange={handleTableChange}
                pagination={{ pageSize: 5 }}
                scroll={{ x: 800 }}
            />
    );
};

export default TableComponent;