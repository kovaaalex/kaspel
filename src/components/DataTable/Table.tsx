import React, { useState } from 'react';
import { Card, Button, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { DataItem, DataTableProps, FormValues } from '../../types/tableTypes';
import TableComponent from '../TableComponent/TableComponent';
import ModalForm from '../Form/Form';
import SearchBar from '../SearchBar/SearchBar';

const DataTable: React.FC<DataTableProps> = ({
    data,
    filteredData,
    searchText,
    onSearchChange,
    onSave,
    onDelete
}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<DataItem | null>(null);
    const [deleteConfirmModal, setDeleteConfirmModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const showModal = (item: DataItem | null = null) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
        setEditingItem(null);
    };
    const handleSave = (values: FormValues) => {
      onSave(values, editingItem);
      setIsModalOpen(false);
      setEditingItem(null);
    };
    const showDeleteConfirm = (id: string) => {
      setItemToDelete(id);
      setDeleteConfirmModal(true);
    };
    const confirmDelete = () => {
        if (itemToDelete) {
            onDelete(itemToDelete);
            setDeleteConfirmModal(false);
            setItemToDelete(null);
        }
    };
    const cancelDelete = () => {
        setDeleteConfirmModal(false);
        setItemToDelete(null);
    };
    return (
        <Card 
            title="Управление данными" 
            extra={
                <Button 
                    type="primary" 
                    icon={<PlusOutlined />}
                    onClick={() => showModal()}
                >
                    Добавить
                </Button>
            }
        >
        <SearchBar 
            searchText={searchText} 
            onSearchChange={onSearchChange} 
        />

        <TableComponent 
            data={filteredData} 
            onEdit={showModal}
            onDelete={showDeleteConfirm}
        />
        <ModalForm
            isOpen={isModalOpen}
            editingItem={editingItem}
            onCancel={handleCancel}
            onSave={handleSave}
        />
        <Modal
            title="Подтвердите удаление"
            open={deleteConfirmModal}
            onOk={confirmDelete}
            onCancel={cancelDelete}
            okText="Да"
            cancelText="Нет"
        >
            <p>Вы уверены, что хотите удалить эту запись?</p>
        </Modal>
      </Card>
    );
};

export default DataTable;