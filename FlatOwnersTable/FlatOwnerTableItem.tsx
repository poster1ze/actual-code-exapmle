import React, { useContext } from 'react';
import { TableCell, IconButton, Menu, MenuItem, TableRow } from '@mui/material';
import { formatAccountName } from 'common/utils/accountsUtils';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { useLocation, useNavigate } from 'react-router-dom';
import { FlatInfo } from 'services/flatOwners/models';
import { MoreVert, Phone, Edit, Add } from '@mui/icons-material';
import {
    PhoneContainer,
    StyledTableRow,
    ClickableTableCell,
    PaymentCodeContainer,
    PaymentCodeText,
    OwnerTableCell,
    PhoneTableCell
} from 'modules/maintainer/pages/FlatOwners/FlatOwnersTable/styles';

interface FlatOwnerTableItemProps {
    row: FlatInfo;
    index: number;
}

export const FlatOwnerTableItem = observer((props: FlatOwnerTableItemProps) => {
    const { authStore } = useStores();
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleEditOwners = () => {
        flatOwnersStore.openFlatUsersModal(props.row);
        handleClose();
    };

    const handleOpenFlatScreen = () => {
        navigate(`/maintainer/flat/${props.row.flatId}/view`, {
            state: location.pathname,
        });
        handleClose();
    };

    const isPhone = (phone: string) => {
        return /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/.test(phone);
    };

    return (
        <StyledTableRow>
            <ClickableTableCell
                onClick={(e) => {
                    e.stopPropagation();
                    flatOwnersStore.openPaymentCodeModal(props.row);
                }}
            >
                <PaymentCodeContainer>
                    {props.row.paymentCode ? (
                        <Edit
                            color={'primary'}
                            sx={{ width: 15, height: 15 }}
                        />
                    ) : (
                        <Add
                            color={'primary'}
                            sx={{ width: 15, height: 15 }}
                        />
                    )}
                    <PaymentCodeText>
                        {props.row.paymentCode || 'Указать л/c'}
                    </PaymentCodeText>
                </PaymentCodeContainer>
            </ClickableTableCell>
            <TableCell>{props.row.houseAddress}</TableCell>
            <TableCell>{props.row.flatNumber || 'Не указан'}</TableCell>
            <TableCell>{props.row.section || 'Не указан'}</TableCell>
            <TableCell>{props.row.floor || 'Не указан'}</TableCell>
            <TableCell>
                {props.row.flatOwners.length ? (
                    props.row.flatOwners.map((owner) => (
                        <TableRow key={`${owner.id} name`}>
                            <OwnerTableCell width={300}>
                                {formatAccountName({
                                    firstName: owner.firstName,
                                    surname: owner.surname,
                                    middleName: owner.middleName,
                                    name: owner.firstName,
                                })}
                            </OwnerTableCell>
                        </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <OwnerTableCell>
                            {'Не указаны'}
                        </OwnerTableCell>
                    </TableRow>
                )}
            </TableCell>
            <TableCell>
                {props.row.flatOwners.length > 0 ? (
                    props.row.flatOwners.map((owner) => (
                        <TableRow key={`${owner.id} phone`}>
                            <PhoneTableCell>
                                <PhoneContainer>
                                    <Phone fontSize="small" />
                                    {isPhone(owner.phoneNumber)
                                        ? owner.phoneNumber
                                        : 'Не указан'}
                                </PhoneContainer>
                            </PhoneTableCell>
                        </TableRow>
                    ))
                ) : (
                    'Не указано'
                )}
            </TableCell>
            <TableCell align="center">
                <IconButton
                    aria-label="more"
                    id={`flat-menu-button-${props.index}`}
                    aria-controls={open ? `flat-menu-${props.index}` : undefined}
                    aria-expanded={open ? 'true' : undefined}
                    aria-haspopup="true"
                    onClick={handleClick}
                    size="small"
                >
                    <MoreVert />
                </IconButton>
                <Menu
                    id={`flat-menu-${props.index}`}
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                        'aria-labelledby': `flat-menu-button-${props.index}`,
                    }}
                >
                    <MenuItem onClick={handleEditOwners}>
                        Изменить собственников
                    </MenuItem>
                    <MenuItem onClick={handleOpenFlatScreen}>
                        Перейти на экран {authStore.isOfficeOrganization() ? 'помещения' : 'квартиры'}
                    </MenuItem>
                </Menu>
            </TableCell>
        </StyledTableRow>
    );
});
