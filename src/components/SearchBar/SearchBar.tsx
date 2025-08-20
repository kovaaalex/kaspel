import React from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { SearchBarProps } from '../../types/tableTypes';

const SearchBar: React.FC<SearchBarProps> = ({ searchText, onSearchChange }) => {
    return (
        <Input
            placeholder="Поиск по таблице..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => onSearchChange(e.target.value)}
            allowClear
        />
    );
};

export default SearchBar;