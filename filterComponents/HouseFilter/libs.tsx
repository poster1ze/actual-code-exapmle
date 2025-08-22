import React from 'react';
import { MenuItem } from '@mui/material';
import { naturalTextComparator } from 'common/components/sortLibs';
import { StyledMenuItem, StyledRadio, HouseNameSpan } from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter/styles';
import { SystemObjectT } from 'services/systemObjects/types';

export const generateHouseOptions = (
    id2SystemObjectMap: { [s: string]: SystemObjectT } = {},
    currentHouseId: number | null,
    setHouseId: (id: number) => void
) => {
    if (Object.keys(id2SystemObjectMap).length) {
        return (
            Object.values(id2SystemObjectMap)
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
                            setHouseId(item.id);
                        }}
                    >
                        <StyledRadio
                            checked={currentHouseId === item.id}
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
};
