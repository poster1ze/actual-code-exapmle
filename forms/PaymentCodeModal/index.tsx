import React, { useContext, useEffect, useState } from 'react';

import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    OutlinedInput,
} from '@mui/material';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';

import FlatOwnersStoreContext from '../../store/context';

interface paymentCodeModalProps {
    update: () => void;
}

const paymentCodeModal = (props: paymentCodeModalProps) => {
    const [paymentCode, setPaymentCode] = useState('');
    const { generalStore } = useStores();
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const open = flatOwnersStore.paymentCodeModal;
    const close = () => {
        flatOwnersStore.closePaymentCodeModal();
        setPaymentCode('');
    };

    const linkPaymentCode = async () => {
        if (!paymentCode.length) {
            generalStore.showSnackbar('Номер лицевого счета не может быть пустым');
            return;
        }
        if (flatOwnersStore.currentOwnersInfo.paymentCode) {
            const { isError, errDescription } =
                await flatOwnersStore.updatePaymentCodeToFlat(paymentCode);

            if (isError) {
                generalStore.showSnackbar(
                    errDescription || 'Произошла ошибка. Проверьте указанные данные.',
                );
            } else {
                generalStore.showSnackbar('Номер лицевого счета изменен.');
                props.update();
                close();
            }
        } else {
            const { isError, errDescription } =
                await flatOwnersStore.codeLinkPaymentCodeToFlat(paymentCode);

            if (isError) {
                generalStore.showSnackbar(
                    errDescription || 'Произошла ошибка. Проверьте указанные данные.',
                );
            } else {
                generalStore.showSnackbar('Номер лицевого счета добавлен.');
                props.update();
                close();
            }
        }
    };

    useEffect(() => {
        if (!flatOwnersStore.currentOwnersInfo) return;
        setPaymentCode(flatOwnersStore.currentOwnersInfo.paymentCode);
    }, [flatOwnersStore.currentOwnersInfo]);

    return (
        <Dialog open={open} onClose={close} fullWidth={true} maxWidth={'xs'}>
            <DialogTitle>
                {flatOwnersStore.currentOwnersInfo &&
                flatOwnersStore.currentOwnersInfo.paymentCode
                    ? 'Изменить лицевой счет'
                    : 'Указать лицевой счет'}
            </DialogTitle>
            <DialogContent>
                <OutlinedInput
                    value={paymentCode}
                    color={'secondary'}
                    id='paymentCode'
                    placeholder='Введите номер лицевого счета'
                    type={'text'}
                    fullWidth
                    onChange={(e) => setPaymentCode(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <Button color='secondary' variant='text' onClick={close}>
                    Закрыть
                </Button>
                <Button
                    color='primary'
                    variant='contained'
                    onClick={linkPaymentCode}
                >
                    Сохранить
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default observer(paymentCodeModal);
