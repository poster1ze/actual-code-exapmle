import React, { useContext } from 'react';
import { SelectChangeEvent } from '@mui/material';
import { observer } from 'mobx-react';
import {
    StyledFormControl,
    SectionLabel,
    StyledCustomSelect
} from 'modules/maintainer/pages/FlatOwners/filterComponents/SectionFilter/styles';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { handleSelectChange } from 'modules/maintainer/pages/FlatOwners/filterComponents/utils';
import { generateSectionOptions } from 'modules/maintainer/pages/FlatOwners/filterComponents/SectionFilter/libs';

interface SectionFilterProps {
    value: number | null;
    onChange: (value: number | null) => void;
    houseId: number | null;
}

export const SectionFilter = observer(({
    value,
    onChange,
    houseId
}: SectionFilterProps) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);

    const handleSectionChange = (e: SelectChangeEvent<unknown>) => {
        handleSelectChange(
            e,
            houseId,
            onChange,
            'disabled'
        );
    };

    const getOptions = () => {
        return generateSectionOptions(
            flatOwnersStore.sectionsWithFloors,
            value,
            onChange
        );
    };

    return (
        <StyledFormControl>
            <SectionLabel>
                Подъезд
            </SectionLabel>
            <StyledCustomSelect
                my={0}
                value={value || 'disabled'}
                disabledText={'Выберите подъезд'}
                options={getOptions()}
                onChange={handleSectionChange}
                disabled={!houseId}
                smallSize={true}
                selectName={'sectionSelect'}
            />
        </StyledFormControl>
    )
});
