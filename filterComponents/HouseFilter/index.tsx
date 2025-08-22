import React, { useContext } from 'react';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    AddressLabel,
    StyledCustomSelect
} from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter/styles';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { generateHouseOptions } from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter/libs';

export const HouseFilter = observer(() => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);

    const getOptions = () => {
        return generateHouseOptions(
            flatOwnersStore.id2SystemObjectMap,
            flatOwnersStore.currentHouseId,
            (id: number) => flatOwnersStore.setHouseId(id)
        );
    }

    return (
        <StyledFormControl>
            <AddressLabel>
                Адрес
            </AddressLabel>
            <StyledCustomSelect
                my={0}
                value={flatOwnersStore.currentHouseId || 'disabled'}
                disabledText={'Выберите дом'}
                options={getOptions()}
                smallSize={true}
                selectName={'houseSelect'}
            />
        </StyledFormControl>
    )
});
