import React from 'react';
import { SelectChangeEvent } from '@mui/material';

export const handleFilterChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  houseId: number | null,
  onChange: (value: string) => void
) => {
  if (houseId) {
    onChange(e.target.value);
  }
};

export const handleSelectChange = (
  e: SelectChangeEvent<unknown>,
  houseId: number | null,
  onChange: (value: number | null) => void,
  disabledValue: string = 'disabled'
) => {
  if (houseId) {
    const selectedValue = e.target.value;
    onChange(selectedValue === disabledValue ? null : Number(selectedValue));
  }
};

export const handleFilterClear = (
  onChange: (value: string) => void
) => {
  onChange('');
};

export const clearIconStyles = (valueLength: number) => ({
  color: '#10346A',
  opacity: valueLength > 0 ? 1 : 0,
});
