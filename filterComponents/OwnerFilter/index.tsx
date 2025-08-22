import React from 'react';
import { X } from 'react-feather';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    OwnerLabel,
    StyledTextField,
    StyledInputAdornment
} from 'modules/maintainer/pages/FlatOwners/filterComponents/OwnerFilter/styles';
import {
    handleFilterChange,
    handleFilterClear,
    clearIconStyles
} from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';

interface OwnerFilterProps {
    value: string;
    onChange: (value: string) => void;
    houseId: number | null;
}

export const OwnerFilter = observer(({
    value,
    onChange,
    houseId
}: OwnerFilterProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFilterChange(
            e,
            houseId,
            onChange
        );
    };

    const handleClear = () => {
        handleFilterClear(onChange);
    };

    return (
        <StyledFormControl>
            <OwnerLabel>
                Собственник
            </OwnerLabel>
            <StyledTextField
                my={0}
                variant={'outlined'}
                value={value}
                placeholder='Введите имя собственника'
                onChange={handleChange}
                disabled={!houseId}
                size={'small'}
                InputProps={{
                    endAdornment: (
                        <StyledInputAdornment position={'end'}>
                            <X
                                style={clearIconStyles(value.length)}
                                width={15}
                                height={15}
                                onClick={handleClear}
                            />
                        </StyledInputAdornment>
                    ),
                }}
            />
        </StyledFormControl>
    )
});
