import { useState, useEffect } from 'react';
import { message } from 'antd';
import { DataItem, FormValues } from '../types/tableTypes';
import { initialData } from '../constants/initial';

export const useTableData = () => {
    const [data, setData] = useState<DataItem[]>([]);
    const [filteredData, setFilteredData] = useState<DataItem[]>([]);
    const [searchText, setSearchText] = useState('');
    useEffect(() => {
        setData(initialData);
        setFilteredData(initialData);
        if (!searchText) {
            setFilteredData(data);
            return;
        }
        const filtered = data.filter(item =>
            Object.values(item).some(val =>
                String(val).toLowerCase().includes(searchText.toLowerCase())
            )
        );
        setFilteredData(filtered);
    }, [searchText, data]);
    const handleSave = (values: FormValues, editingItem: DataItem | null) => {
        try {
            const newItem: DataItem = {
                id: editingItem ? editingItem.id : String(Date.now()),
                name: values.name,
                date: values.date.format('YYYY-MM-DD'),
                value: values.value
            };
            if (editingItem) {
                setData(prev => prev.map(item => 
                    item.id === editingItem.id ? newItem : item
                ));
                message.success('Запись успешно обновлена');
            } else {
                setData(prev => [...prev, newItem]);
                message.success('Запись успешно добавлена');
            }
        } catch (error) {
            message.error('Ошибка при сохранении данных');
            throw error;
        }
    };
    const handleDelete = (id: string) => {
        const newData = data.filter(item => item.id !== id);
        setData(newData);
        if (!searchText) {
            setFilteredData(newData);
        } else {
            const filtered = newData.filter(item =>
                Object.values(item).some(val =>
                    String(val).toLowerCase().includes(searchText.toLowerCase())
                )
            );
            setFilteredData(filtered);
        }
        message.success('Запись успешно удалена');
    };
    return {
        data,
        filteredData,
        searchText,
        setSearchText,
        handleSave,
        handleDelete
    };
};