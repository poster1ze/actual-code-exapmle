import React from 'react';

import { MoreVert } from '@mui/icons-material';
import { Menu, MenuItem, PopoverProps, IconButton } from '@mui/material';
import { API_URL } from 'apiCommandsExecutor';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';
import ImportExcelForm from 'modules/maintainer/pages/systemObjectsPage/forms/ImportExcelForm';
import { getAccess } from 'services/accesses';
import { ImportFile } from 'stores/systemObjects';
import { iconButtonStyles } from './styles';

export interface SearchMenuProps {
    houseId: number;
}

export const SearchMenu = observer(({ houseId }: SearchMenuProps) => {
    const { systemObjectsStore, authStore } = useStores();
    const [anchorMenu, setAnchorMenu] =
        React.useState<PopoverProps['anchorEl']>(null);
    const open = Boolean(anchorMenu);

    const handleClick = (event: React.SyntheticEvent) => {
        event.stopPropagation();
        setAnchorMenu(event.currentTarget);
    };

    const handleClose = (event: React.SyntheticEvent) => {
        event.stopPropagation();
        setAnchorMenu(null);
    };
    return (
        <div>
            <ImportExcelForm houseId={houseId} />
            <IconButton
                id='flat-search-button'
                aria-haspopup='true'
                onClick={handleClick}
                color={'default'}
                size="small"
                sx={iconButtonStyles}
            >
                <MoreVert />
            </IconButton>
            <Menu
                id='flat-search-menu'
                anchorEl={anchorMenu}
                open={open}
                onClose={handleClose}
                disableRestoreFocus
            >
                <MenuItem
                    id={'1'}
                    onClick={() => {
                        systemObjectsStore.changeCurrentImportModalState(
                            ImportFile.resident,
                        );
                        systemObjectsStore.openImportExcelFileForm();
                    }}
                >
                    Импорт {authStore.isOfficeOrganization() ? 'собственников' : 'жителей' } через добавление
                </MenuItem>
                <MenuItem
                    id={'2'}
                    onClick={() => {
                        systemObjectsStore.changeCurrentImportModalState(
                            ImportFile.invite,
                        );
                        systemObjectsStore.openImportExcelFileForm();
                    }}
                >
                    Импорт {authStore.isOfficeOrganization() ? 'собственников' : 'жителей' } через приглашение
                </MenuItem>
                <MenuItem
                    id={'3'}
                    onClick={() => {
                        systemObjectsStore.changeCurrentImportModalState(
                            ImportFile.receipt,
                        );
                        systemObjectsStore.openImportExcelFileForm();
                    }}
                >
                    Импорт квитанций
                </MenuItem>
                <MenuItem
                    id={'4'}
                    onClick={async () => {
                        systemObjectsStore.changeCurrentImportModalState(
                            ImportFile.flat,
                        );
                        systemObjectsStore.openImportExcelFileForm();
                    }}
                >
                    Импорт {authStore.isOfficeOrganization() ? 'помещений' : 'квартир' }
                </MenuItem>
                <MenuItem
                    id={'5'}
                    onClick={async () => {
                        systemObjectsStore.changeCurrentImportModalState(
                            ImportFile.measurements,
                        );
                        systemObjectsStore.openImportExcelFileForm();
                    }}
                >
                    Импорт показаний
                </MenuItem>
                <MenuItem
                    id={'6'}
                    onClick={async () => {
                        const accessToken = await getAccess({
                            actionType: 'Download',
                        });
                        if (accessToken) {
                            window.open(
                                `${API_URL}/api/download/table-flats/${houseId}.xlsx?accessToken=${accessToken.token}`,
                            );
                        }
                    }}
                >
                    Экспорт {authStore.isOfficeOrganization() ? 'помещений' : 'квартир' }
                </MenuItem>
                <MenuItem
                    id={'7'}
                    onClick={async () => {
                        const accessToken = await getAccess({
                            actionType: 'Download',
                        });
                        if (accessToken) {
                            window.open(
                                `${API_URL}/api/download/table-flats/withoutResidents/${houseId}.xlsx?accessToken=${accessToken.token}`,
                            );
                        }
                    }}
                >
                    Экспорт шаблона массового добавления {authStore.isOfficeOrganization() ? 'собственников' : 'жителей' }
                </MenuItem>
                <MenuItem
                    id={'8'}
                    onClick={async () => {
                        const accessToken = await getAccess({
                            actionType: 'Download',
                        });
                        if (accessToken) {
                            window.open(
                                `${API_URL}/api/download/table-flats-invitations/withoutResidents/${houseId}.xlsx?accessToken=${accessToken.token}`,
                            );
                        }
                    }}
                >
                    Экспорт шаблона массового приглашения {authStore.isOfficeOrganization() ? 'собственников' : 'жителей' }
                </MenuItem>
            </Menu>
        </div>
    );
});
