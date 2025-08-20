import { Dayjs } from 'dayjs';

export interface DataItem {
  id: string;
  name: string;
  date: string;
  value: number;
}

export interface FormValues {
  name: string;
  date: Dayjs;
  value: number;
}

export interface TableComponentProps {
  data: DataItem[];
  onEdit: (item: DataItem) => void;
  onDelete: (id: string) => void;
}

export interface ModalFormProps {
  isOpen: boolean;
  editingItem: DataItem | null;
  onCancel: () => void;
  onSave: (values: FormValues) => void;
}

export interface SearchBarProps {
  searchText: string;
  onSearchChange: (text: string) => void;
}
export interface DataTableProps {
  data: DataItem[];
  filteredData: DataItem[];
  searchText: string;
  onSearchChange: (text: string) => void;
  onSave: (values: FormValues, editingItem: DataItem | null) => void;
  onDelete: (id: string) => void;
}