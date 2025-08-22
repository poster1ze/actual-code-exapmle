import React from 'react';
import {
    TableBody,
    TableHead,
    TableRow,
} from '@mui/material';
import { observer } from 'mobx-react';
import { useStores } from 'hooks';
import { StyledPaper, StyledTable, StyledHeaderCell } from 'modules/maintainer/pages/FlatOwners/FlatOwnersTable/styles';
import { FlatInfo } from 'services/flatOwners/models';
import { FlatOwnerTableItem } from 'modules/maintainer/pages/FlatOwners/FlatOwnersTable/FlatOwnerTableItem';

interface FlatOwnersTableProps {
    flatOwnersInfo: FlatInfo[];
}

export const FlatOwnersTable: React.FC<FlatOwnersTableProps> = observer(({ flatOwnersInfo }) => {
    const { authStore } = useStores();

    return (
        <StyledPaper>
            <StyledTable size='small'>
                <TableHead>
                    <TableRow>
                        <StyledHeaderCell>Лицевой счет</StyledHeaderCell>
                        <StyledHeaderCell>{authStore.isOfficeOrganization() ? 'Здание' : 'Дом'}</StyledHeaderCell>
                        <StyledHeaderCell>{authStore.isOfficeOrganization() ? 'Помещение' : 'Квартира'}</StyledHeaderCell>
                        <StyledHeaderCell>Подъезд</StyledHeaderCell>
                        <StyledHeaderCell>Этаж</StyledHeaderCell>
                        <StyledHeaderCell>Собственники</StyledHeaderCell>
                        <StyledHeaderCell>Контакты</StyledHeaderCell>
                        <StyledHeaderCell></StyledHeaderCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {flatOwnersInfo.map(
                        (flatInfo, index) => (
                            <FlatOwnerTableItem
                                row={flatInfo}
                                index={index}
                                key={index}
                            />
                        ),
                    )}
                </TableBody>
            </StyledTable>
        </StyledPaper>
    );
});
