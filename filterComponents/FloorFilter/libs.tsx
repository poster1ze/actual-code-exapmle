import React from 'react';
import { MenuItem } from '@mui/material';
import { StyledMenuItem, StyledRadio } from 'modules/maintainer/pages/FlatOwners/filterComponents/FloorFilter/styles';
import { SectionsResponse } from 'services/systemObjects/models';

export const generateFloorOptions = (
    sectionsWithFloors: SectionsResponse[] | null,
    sectionValue: number | null,
    value: number | null,
    onChange: (value: number | null) => void
) => {
    const options = [];

    if (sectionsWithFloors && sectionsWithFloors.length > 0 && sectionValue) {
        const selectedSection = sectionsWithFloors.find(
            section => section.section === sectionValue
        );

        if (selectedSection && selectedSection.floors.length > 0) {
            selectedSection.floors
                .slice()
                .sort((a, b) => a - b)
                .forEach(floor => {
                    options.push(
                        <StyledMenuItem
                            key={floor}
                            value={floor}
                            component="li"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onChange(floor);
                            }}
                        >
                            <StyledRadio
                                checked={value === floor}
                                size="small"
                            />
                            <span>{floor}</span>
                        </StyledMenuItem>
                    );
                });
            return options;
        }
    }

    return [
        <MenuItem key="no-options" value="no-items" disabled>
            Нет доступных этажей
        </MenuItem>
    ];
};
