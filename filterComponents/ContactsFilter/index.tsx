import React from 'react';
import { X } from 'react-feather';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    ContactsLabel,
    StyledTextField,
    StyledInputAdornment
} from 'modules/maintainer/pages/FlatOwners/filterComponents/ContactsFilter/styles';
import {
    handleFilterChange,
    handleFilterClear,
    clearIconStyles
} from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';

interface ContactsFilterProps {
    value: string;
    onChange: (value: string) => void;
    houseId: number | null;
}

export const ContactsFilter = observer(({
    value,
    onChange,
    houseId
}: ContactsFilterProps) => {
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
            <ContactsLabel>
                Контакты
            </ContactsLabel>
            <StyledTextField
                my={0}
                variant={'outlined'}
                value={value}
                placeholder='Введите номер телефона'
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
