import React from 'react'
import { Input } from 'antd';
import type { ISearchBarProps } from '../types';

const SearchBar: React.FC<ISearchBarProps> = ({ value, onChange }) => {
    return (
        <Input.Search
            placeholder="Search by name or email..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            allowClear
            enterButton
            className="w-full"
        />
    );
};

export default SearchBar;