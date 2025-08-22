import React from 'react';
import { useStores } from 'hooks';
import { X } from 'react-feather';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    FlatNumberLabel,
    StyledTextField,
    StyledInputAdornment
} from 'modules/maintainer/pages/FlatOwners/filterComponents/FlatNumberFilter/styles';
import {
    handleFilterChange,
    handleFilterClear,
    clearIconStyles
} from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';

interface FlatNumberFilterProps {
    value: string;
    onChange: (value: string) => void;
    houseId: number | null;
}

export const FlatNumberFilter = observer(({
    value,
    onChange,
    houseId
}: FlatNumberFilterProps) => {
    const { authStore } = useStores();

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
            <FlatNumberLabel>
                {authStore.isOfficeOrganization() ? 'Помещение' : 'Квартира'}
            </FlatNumberLabel>
            <StyledTextField
                my={0}
                variant={'outlined'}
                value={value}
                placeholder='Введите номер квартиры'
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
