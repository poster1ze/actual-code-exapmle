import React from 'react';
import { X } from 'react-feather';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    PaymentCodeLabel,
    StyledTextField,
    StyledInputAdornment
} from 'modules/maintainer/pages/FlatOwners/filterComponents/PaymentCodeFilter/styles';
import {
    handleFilterChange,
    handleFilterClear,
    clearIconStyles
} from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';

interface PaymentCodeFilterProps {
    value: string;
    onChange: (value: string) => void;
    houseId: number | null;
}

export const PaymentCodeFilter = observer(({
    value,
    onChange,
    houseId
}: PaymentCodeFilterProps) => {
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
            <PaymentCodeLabel>
                Лицевой счёт
            </PaymentCodeLabel>
            <StyledTextField
                my={0}
                variant={'outlined'}
                value={value}
                placeholder='Введите номер'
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
