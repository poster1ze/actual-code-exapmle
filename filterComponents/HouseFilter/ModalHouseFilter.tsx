import React, { useContext } from 'react';
import { MenuItem } from '@mui/material';
import { naturalTextComparator } from 'common/components/sortLibs';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    AddressLabel,
    StyledCustomSelect,
    StyledMenuItem,
    StyledRadio,
    HouseNameSpan
} from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter/styles';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';

interface ModalHouseFilterProps {
    value: number | null;
    onChange: (value: number | null) => void;
}

export const ModalHouseFilter = observer(({
    value,
    onChange
}: ModalHouseFilterProps) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);

    const options = () => {
        if (Object.keys(flatOwnersStore.id2SystemObjectMap).length) {
            return (
                Object.values(flatOwnersStore.id2SystemObjectMap)
                    .slice()
                    .sort((a, b) => naturalTextComparator(a.data.name, b.data.name))
                    .map((item) => (
                        <StyledMenuItem
                            key={item.id}
                            value={item.id}
                            component="li"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onChange(item.id);
                            }}
                        >
                            <StyledRadio
                                checked={value === item.id}
                                size="small"
                            />
                            <HouseNameSpan>
                                {item.data.name}
                            </HouseNameSpan>
                        </StyledMenuItem>
                    ))
            )
        } else {
            return [
                <MenuItem key="no-options" value="no-items" disabled>
                    Нет доступных домов
                </MenuItem>,
            ]
        }
    }

    return (
        <StyledFormControl>
            <AddressLabel>
                Адрес
            </AddressLabel>
            <StyledCustomSelect
                my={0}
                value={value || 'disabled'}
                disabledText={'Выберите дом'}
                options={options()}
                smallSize={true}
                selectName={'houseSelect'}
            />
        </StyledFormControl>
    )
});
