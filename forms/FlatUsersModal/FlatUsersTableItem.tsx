import React, { useContext, useEffect, useState } from 'react';

import { FormControlLabel, Switch, TableCell, TableRow } from '@mui/material';
import { TextField } from 'common/components/libs';
import { formatAccountName } from 'common/utils/accountsUtils';
import { observer } from 'mobx-react';
import FlatUsersStoreContext from 'modules/maintainer/pages/FlatUsers/store/context';
import { AccountClientModel } from 'services/accounts/models';

import FlatOwnersStoreContext from '../../store/context';


interface flatUsersTableItemProps {
    row: AccountClientModel;
    update: () => void;
}

const FlatUsersTableItem = (props: flatUsersTableItemProps) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const flatUsersStore = useContext(FlatUsersStoreContext);
    const [percentage, setPercentage] = useState('');

    const isPhone = (phone: string) => {
        return /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/.test(phone);
    };

    const found = flatOwnersStore.currentOwnersInfo.flatOwners.find(
        (i) => i.id === props.row.id,
    );

    const renderOwnerCell = () => {
        if (flatOwnersStore.currentOwnersInfo) {
            const onChange = () => {
                if (found) {
                    const filter =
                        flatOwnersStore.currentOwnersInfo.flatOwners.filter(
                            (i) => i.id !== props.row.id,
                        );
                    flatOwnersStore.setOwnersInfo({
                        ...flatOwnersStore.currentOwnersInfo,
                        flatOwners: filter,
                    });
                } else {
                    flatOwnersStore.currentOwnersInfo.flatOwners.push({
                        id: props.row.id,
                        middleName: props.row.data.middleName,
                        firstName: props.row.data.firstName,
                        surname: props.row.data.surname,
                        percentageShare: null,
                        phoneNumber: props.row.data.phoneNumber,
                        email: props.row.data.email,
                    });
                }
            };

            return (
                <TableCell>
                    <FormControlLabel
                        control={
                            <Switch
                                defaultChecked
                                checked={!!found}
                                onChange={onChange}
                            />
                        }
                        label={found ? 'Собственник' : 'Не собственник'}
                    />
                </TableCell>
            );
        }
    };

    const renderPercentageShare = () => {
        const onChange = (e) => {
            const value = e.target.value;
            const map = flatOwnersStore.currentOwnersInfo.flatOwners.map((i) =>
                i.id === props.row.id
                    ? {
                          ...i,
                          percentageShare: parseFloat(value) || null,
                      }
                    : i,
            );
            flatOwnersStore.setOwnersInfo({
                ...flatOwnersStore.currentOwnersInfo,
                flatOwners: map,
            });
            setPercentage(value);
        };
        return (
            <TableCell>
                <TextField
                    my={0}
                    variant={'outlined'}
                    style={{ flex: 1 }}
                    value={percentage}
                    disabled={!found}
                    size={'small'}
                    onChange={(e) => found && onChange(e)}
                    inputProps={{
                        style: {
                            color: '#10346A',
                            fontWeight: 500,
                            cursor: 'pointer',
                        },
                    }}
                />
            </TableCell>
        );
    };

    useEffect(() => {
        if (found) {
            setPercentage(
                found.percentageShare !== null
                    ? String(found.percentageShare)
                    : '',
            );
        }
    }, [flatOwnersStore.currentOwnersInfo?.flatOwners.length, found]);

    return (
        <TableRow>
            <TableCell>{formatAccountName(props.row.data)}</TableCell>
            {renderOwnerCell()}
            {renderPercentageShare()}
            <TableCell>
                {isPhone(props.row.data.phoneNumber)
                    ? props.row.data.phoneNumber || 'Не указан'
                    : '-'}
            </TableCell>
            <TableCell>
                <span
                    style={{
                        color: '#2A73FF',
                        cursor: 'pointer',
                    }}
                    onClick={() =>
                        flatUsersStore.openModal(
                            flatOwnersStore.currentOwnersInfo.flatId,
                            props.row,
                        )
                    }
                >
                    Редактировать
                </span>
            </TableCell>
        </TableRow>
    );
};

export default observer(FlatUsersTableItem);
