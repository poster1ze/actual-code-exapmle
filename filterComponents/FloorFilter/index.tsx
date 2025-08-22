import React, { useContext } from 'react';
import { SelectChangeEvent } from '@mui/material';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    FloorLabel,
    StyledCustomSelect
} from 'modules/maintainer/pages/FlatOwners/filterComponents/FloorFilter/styles';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { handleSelectChange } from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';
import { generateFloorOptions } from 'modules/maintainer/pages/FlatOwners/filterComponents/FloorFilter/libs';

interface FloorFilterProps {
    value: number | null;
    onChange: (value: number | null) => void;
    houseId: number | null;
    sectionValue?: number | null;
}

export const FloorFilter = observer(({
    value,
    onChange,
    houseId,
    sectionValue
}: FloorFilterProps) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);

    const handleFloorSelectChange = (e: SelectChangeEvent<unknown>) => {
        handleSelectChange(
            e,
            houseId,
            onChange,
            'disabled'
        );
    };

    const getOptions = () => {
        return generateFloorOptions(
            flatOwnersStore.sectionsWithFloors,
            sectionValue,
            value,
            onChange
        );
    };

    return (
        <StyledFormControl>
            <FloorLabel>
                Этаж
            </FloorLabel>
            <StyledCustomSelect
                my={0}
                value={value || 'disabled'}
                disabledText={'Выберите этаж'}
                options={getOptions()}
                onChange={handleFloorSelectChange}
                disabled={!houseId || !sectionValue}
                smallSize={true}
                selectName={'floorSelect'}
            />
        </StyledFormControl>
    )
});
