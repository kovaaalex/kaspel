import React from 'react';
import { useTableData } from './hooks/useData';
import DataTable from './components/DataTable/Table';

const App: React.FC = () => {
    const {
        data,
        filteredData,
        searchText,
        setSearchText,
        handleSave,
        handleDelete
    } = useTableData();

    return (
        <DataTable
            data={data}
            filteredData={filteredData}
            searchText={searchText}
            onSearchChange={setSearchText}
            onSave={handleSave}
            onDelete={handleDelete}
        />
    );
};

export default App;