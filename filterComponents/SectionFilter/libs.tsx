import React from 'react';
import { MenuItem } from '@mui/material';
import { StyledMenuItem, StyledRadio } from 'modules/maintainer/pages/FlatOwners/filterComponents/SectionFilter/styles';
import { SectionsResponse } from 'services/systemObjects/models';

export const generateSectionOptions = (
    sectionsWithFloors: SectionsResponse[] | null,
    value: number | null,
    onChange: (value: number | null) => void
) => {
    const options = [];

    if (sectionsWithFloors && sectionsWithFloors.length > 0) {
        sectionsWithFloors
            .slice()
            .sort((a, b) => a.section - b.section)
            .forEach((sectionData, index) => {
                options.push(
                    <StyledMenuItem
                        key={`${index}_${sectionData.section}`}
                        value={sectionData.section}
                        component="li"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onChange(sectionData.section);
                        }}
                    >
                        <StyledRadio
                            checked={value === sectionData.section}
                            size="small"
                        />
                        <span>{sectionData.section}</span>
                    </StyledMenuItem>
                );
            });
    } else {
        return [
            <MenuItem key="no-options" value="no-items" disabled>
                Нет доступных подъездов
            </MenuItem>
        ];
    }

    return options;
};
