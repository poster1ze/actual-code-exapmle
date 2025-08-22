import React, { useContext, useEffect } from 'react';
import { TableBody } from '@mui/material';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';
import AddUserModal from 'modules/maintainer/pages/FlatUsers/AddUserModal';
import FlatUsersStoreContext from 'modules/maintainer/pages/FlatUsers/store/context';
import FlatUsersTableItem from 'modules/maintainer/pages/FlatOwners/forms/FlatUsersModal/FlatUsersTableItem';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import {
    StyledDialog,
    StyledDialogTitle,
    StyledDialogContent,
    StyledDialogActions,
    StyledTable,
    StyledTableHead,
    StyledTableRow,
    StyledTableCell,
    ActionButton,
    CloseButton,
    SaveButton
} from 'modules/maintainer/pages/FlatOwners/forms/FlatUsersModal/styles';

interface flatUsersModalProps {
    update: () => void;
}

const FlatUsersModal = (props: flatUsersModalProps) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const { generalStore, authStore } = useStores();
    const flatUsersStore = useContext(FlatUsersStoreContext);
    const open = flatOwnersStore.flatUsersModal;
    const close = () => flatOwnersStore.closeFlatUserModal();

    const update = async () => {
        if (
            flatOwnersStore.currentOwnersInfo.flatOwners.length &&
            flatOwnersStore.currentOwnersInfo.flatOwners.filter(
                (i) => i.percentageShare > 100,
            ).length
        ) {
            generalStore.showSnackbar(
                'Доля собственника не может превышать 100%',
            );
            return;
        }
        if (
            flatOwnersStore.currentOwnersInfo.flatOwners.length &&
            flatOwnersStore.currentOwnersInfo.flatOwners
                .map((i) => (!i.percentageShare ? 0 : i.percentageShare))
                .reduce((a, b) => {
                    return a + b;
                }, 0) > 100
        ) {
            generalStore.showSnackbar(
                'Сумма долей собственников не может превышать 100%',
            );
            return;
        }

        const isError = await flatOwnersStore.updateFlatOwner();
        if (!isError) {
            generalStore.showSnackbar(
                'Информация о собственниках квартиры успешно обновлена',
            );
            await flatOwnersStore.updateFlatOwners();
            close();
        } else {
            generalStore.showSnackbar(
                'При обновлении информации произошла ошибка',
            );
        }
    };

    useEffect(() => {
        if (!flatOwnersStore.currentOwnersInfo) return;
        if (!flatOwnersStore.currentOwnersInfo.flatId) return;
        flatOwnersStore.getHouseResidents();
    }, [flatOwnersStore.currentOwnersInfo?.flatId]);

    return (
        <StyledDialog open={open} onClose={close} fullWidth maxWidth={'md'}>
            <StyledDialogTitle>
                {authStore.isOfficeOrganization() ? 'Изменить собственников помещения' : 'Изменить собственников квартиры'}
                <ActionButton
                    variant={'text'}
                    onClick={() =>
                        flatUsersStore.openModal(
                            flatOwnersStore.currentOwnersInfo.flatId,
                        )
                    }
                >
                    {authStore.isOfficeOrganization() ? 'Добавить нового человека' : 'Добавить нового жителя'}
                </ActionButton>
            </StyledDialogTitle>
            <StyledDialogContent>
                <StyledTable size='small'>
                    <StyledTableHead>
                        <StyledTableRow>
                            <StyledTableCell>ФИО</StyledTableCell>
                            <StyledTableCell>Собственник</StyledTableCell>
                            <StyledTableCell>Доля в собственности (%)</StyledTableCell>
                            <StyledTableCell>Телефон</StyledTableCell>
                            <StyledTableCell colSpan={2} rowSpan={2}>
                                Действия
                            </StyledTableCell>
                        </StyledTableRow>
                    </StyledTableHead>
                    <TableBody>
                        {flatOwnersStore.usersData.map((user, index) => (
                            <FlatUsersTableItem
                                row={user}
                                update={props.update}
                                key={index}
                            />
                        ))}
                    </TableBody>
                </StyledTable>
            </StyledDialogContent>
            <StyledDialogActions>
                <CloseButton color='secondary' variant='text' onClick={close}>
                    Закрыть
                </CloseButton>
                <SaveButton variant={'contained'} onClick={update}>
                    Сохранить изменения
                </SaveButton>
            </StyledDialogActions>
            <AddUserModal from={'owners'} />
        </StyledDialog>
    );
};

export default observer(FlatUsersModal);
