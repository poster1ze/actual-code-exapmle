import React, { useContext, useEffect, useState } from 'react';

import { Autocomplete } from '@mui/lab';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText, InputAdornment,
    MenuItem,
    TextField,
    Typography
} from '@mui/material';
import { FormControl } from 'common/components/libs';
import { naturalTextComparator } from 'common/components/sortLibs';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';
import ObjectsFormSelect from 'modules/maintainer/pages/systemObjectsPage/components/ObjectsFormSelect';
import { X } from 'react-feather';
import { FlatWithCounting } from 'services/flatOwners/models';

import FlatOwnersStoreContext from '../../store/context';


interface invitationModalProps {
    update: () => void;
}

const InvitationModal = (props: invitationModalProps) => {
    const { authStore, generalStore } = useStores();
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const open = flatOwnersStore.invitationModal;
    const close = () => {
        flatOwnersStore.closeInvitationModal();
        setTimeout(() => {
            setPhone('');
            setBase(true);
            setFound(false);
        }, 300);
    };
    const [base, setBase] = useState(true);
    const [found, setFound] = useState(false);
    const [phone, setPhone] = useState('');
    const [err, setErr] = useState(false);

    const isPhone = (phone: string) => {
        return /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/.test(phone);
    };

    const checkPhone = async () => {
        setErr(false);

        const cleanPhone = phone.replace(/\D/g, '');

        if (!isPhone(cleanPhone)) {
            generalStore.showSnackbar('Введите корректный номер телефона.');
            setErr(true);
            return;
        }

        await flatOwnersStore.getHouseResidentByPhone({ phone: cleanPhone });

        if (flatOwnersStore.foundUser) {
            setFound(true);
            setBase(false);
        } else {
            setFound(false);
            const rawCurrentCode = flatOwnersStore.flatIdInv?.paymentCode;
            const hasCurrentCode =
                rawCurrentCode !== null &&
                rawCurrentCode !== undefined &&
                String(rawCurrentCode) !== '';
            const currentCode = parseInt(String(rawCurrentCode));
            const newCode = parseInt(flatOwnersStore.paymentCodeInv);
            const flatId = flatOwnersStore.flatIdInv?.id;

            let codeUpdated = false;

            if (!isNaN(newCode)) {
                if (!hasCurrentCode) {
                    const result =
                        await flatOwnersStore.codeLinkPaymentCodeToFlat(
                            flatOwnersStore.paymentCodeInv, flatId
                        );
                    if (result.isError) {
                        generalStore.showSnackbar(
                            result.errDescription ||
                            'Произошла ошибка при привязке лицевого счёта');
                        return;
                    }
                    codeUpdated = true;
                } else if (currentCode !== newCode) {
                    const result =
                        await flatOwnersStore.updatePaymentCodeToFlat(
                            flatOwnersStore.paymentCodeInv, flatId
                        );
                    if (result.isError) {
                        generalStore.showSnackbar(
                            result.errDescription ||
                            'Произошла ошибка при обновлении лицевого счёта');
                        return;
                    }
                    codeUpdated = true;
                } else {
                    codeUpdated = true;
                }
            }

            const inviteResult = await flatOwnersStore.inviteUser(cleanPhone);

            if (!inviteResult.isError) {
                const codeMsg = codeUpdated && (!hasCurrentCode || currentCode !== newCode)
                    ? ' Лицевой счёт успешно обновлён'
                    : '';
                generalStore.showSnackbar(`Приглашение по номеру ${cleanPhone} успешно отправлено.${codeMsg}`);
                if (flatOwnersStore.currentHouseId) {
                    props.update();
                }
                close();
            } else {
                generalStore.showSnackbar(inviteResult.errDescription || 'Произошла ошибка при отправке приглашения');
            }
        }
    };

    const inviteUser = async () => {
        const rawCurrentCode = flatOwnersStore.flatIdInv?.paymentCode;
        const hasCurrentCode =
            rawCurrentCode !== null &&
            rawCurrentCode !== undefined &&
            String(rawCurrentCode) !== '';
        const currentCode = parseInt(String(rawCurrentCode));
        const newCode = parseInt(flatOwnersStore.paymentCodeInv);
        const cleanPhone = phone.replace(/\D/g, '');

        let codeUpdated = false;

        if (!isNaN(newCode)) {
            const flatId = flatOwnersStore.flatIdInv?.id;

            if (!hasCurrentCode) {
                const result =
                    await flatOwnersStore.codeLinkPaymentCodeToFlat(
                        flatOwnersStore.paymentCodeInv, flatId
                    );
                if (result.isError) {
                    generalStore.showSnackbar(
                        result.errDescription ||
                        'Произошла ошибка при привязке лицевого счёта');
                    return;
                }
                codeUpdated = true;
            } else if (currentCode !== newCode) {
                const result =
                    await flatOwnersStore.updatePaymentCodeToFlat(
                        flatOwnersStore.paymentCodeInv, flatId
                    );
                if (result.isError) {
                    generalStore.showSnackbar(result.errDescription ||
                        'Произошла ошибка при обновлении лицевого счёта');
                    return;
                }
                codeUpdated = true;
            } else {
                codeUpdated = true;
            }
        }

        const inviteResult = await flatOwnersStore.inviteUser(cleanPhone);

        if (!inviteResult.isError) {
            const codeMsg = codeUpdated && (!hasCurrentCode || currentCode !== newCode)
                ? ' Лицевой счёт успешно обновлён'
                : '';
            generalStore.showSnackbar(`Приглашение по номеру ${cleanPhone} успешно отправлено.${codeMsg}`);
            if (flatOwnersStore.currentHouseId) {
                props.update();
            }
            close();
        } else {
            generalStore.showSnackbar(inviteResult.errDescription || 'Произошла ошибка при отправке приглашения');
        }
    };



    useEffect(() => {
        if (!flatOwnersStore.currentHouseId) return;
        if (open) {
            flatOwnersStore.setHouseIdInv(flatOwnersStore.currentHouseId);
        }
    }, [flatOwnersStore.currentHouseId, open]);

    return (
        <Dialog open={open} onClose={close} fullWidth maxWidth={'sm'}>
            <DialogContent>
                {base ? (
                    <>
                        <Typography variant={'h5'}>
                            Пригласить жителя
                        </Typography>
                        <DialogContentText style={{ marginTop: '10px' }}>
                            Вы можете пригласить жителя через СМС-сообщение,
                            чтобы он самостоятельно зарегистрировался в системе
                            через мобильное приложение.
                        </DialogContentText>
                        <>
                            <Typography variant={'h6'} style={{ marginTop: 15 }}>
                                Адрес квартиры, в которую отправляется приглашение
                            </Typography>
                            <FormControl my={3} style={{ flex: 1 }} fullWidth>
                                <span
                                    style={{
                                        fontSize: 13,
                                        color: '#8A8A8A',
                                        marginBottom: 3,
                                    }}
                                >
                                    {authStore.isOfficeOrganization() ? 'Выберите здание' : 'Выберите дом'}
                                </span>
                                <ObjectsFormSelect
                                    my={0}
                                    style={{ flex: 1, width: 300 }}
                                    value={
                                    flatOwnersStore.houseIdInv || 'disabled'
                                }
                                    handleChange={(e) => {
                                        flatOwnersStore.setHouseIdInv(
                                            e.target.value as number,
                                        );
                                    }}
                                    options={[
                                        <MenuItem
                                            value={'disabled'}
                                            disabled
                                            key='empty'
                                        >
                                            Не выбрано
                                        </MenuItem>,
                                        ...Object.values(
                                            flatOwnersStore.id2SystemObjectMap,
                                        ).slice().sort((a, b) =>
                                            naturalTextComparator(a.data.name, b.data.name))
                                            .map((item) => (
                                                <MenuItem key={item.id} value={item.id}>
                                                    <span
                                                        style={{
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            whiteSpace: 'nowrap',
                                                        }}
                                                    >
                                                        {item.data.name}
                                                    </span>
                                                </MenuItem>
                                            )),
                                    ]}
                                    selectName={'houseInvSelect'}
                                />
                            </FormControl>
                            <FormControl my={3} style={{ flex: 1 }} fullWidth>
                                <span
                                    style={{
                                        fontSize: 13,
                                        color: '#8A8A8A',
                                        marginBottom: 3,
                                    }}
                                >
                                    {authStore.isOfficeOrganization()
                                        ? 'Выберите помещение'
                                        : 'Выберите квартиру'}
                                </span>
                                <Autocomplete
                                    id='tags-outlined'
                                    disabled={!flatOwnersStore.houseIdInv}
                                    style={{ flex: 1, width: 300 }}
                                    options={flatOwnersStore.flats}
                                    noOptionsText={'Квартиры не найдены'}
                                    getOptionLabel={(option) => option.name}
                                    value={flatOwnersStore.flatIdInv}
                                    onChange={(
                                        e,
                                        newValue: FlatWithCounting,
                                    ) => flatOwnersStore.setFlatIdInv(newValue)}
                                    renderInput={(params) => (
                                        <TextField
                                            placeholder={
                                                authStore.isOfficeOrganization()
                                                    ? 'Помещение'
                                                    : 'Квартира'
                                            }
                                            {...params}
                                        />
                                    )}
                                />
                            </FormControl>
                        </>
                        <Typography variant={'h6'} style={{ marginTop: 10 }}>Лицевой счёт квартиры</Typography>
                        <DialogContentText style={{ marginTop: '5px' }}>
                           Вместе с приглашением нового пользователя,
                            Вы можете обновить лицевой счёт квартиры,
                            в которую собираетесь пригласить жителя
                        </DialogContentText>
                        <>
                            <FormControl my={3} style={{ flex: 1 }} fullWidth>
                                <span
                                    style={{
                                        fontSize: 13,
                                        color: '#8A8A8A',
                                        marginBottom: 3,
                                    }}
                                >
                                Введите новый номер лицевого счёта
                            </span>
                                <TextField
                                    variant={'outlined'}
                                    style={{ width: 300 }}
                                    value={flatOwnersStore.paymentCodeInv}
                                    placeholder='Введите номер'
                                    inputProps={{
                                        style: {
                                            color: '#10346A',
                                            fontWeight: 500,
                                        },
                                    }}
                                    onChange={(e) => {
                                        flatOwnersStore.setPaymentCode(e.target.value);
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position={'end'}>
                                                <X
                                                    style={{
                                                        color: '#10346A',
                                                        cursor: 'pointer',
                                                        opacity:
                                                            flatOwnersStore.paymentCodeInv.length
                                                                ? 1
                                                                : 0,
                                                    }}
                                                    width={15}
                                                    height={15}
                                                    onClick={() =>
                                                        flatOwnersStore.resetPaymentCode()
                                                    }
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormControl>
                        </>
                        <Typography variant={'h6'} style={{ marginTop: 10 }}>Проверка номера телефона</Typography>
                        <DialogContentText style={{ marginTop: '5px' }}>
                            Введите номер телефона
                            жителя для проверки на наличие ранее созданного
                            аккаунта в Wise.
                        </DialogContentText>
                        <>
                            <FormControl my={3} style={{ flex: 1 }} fullWidth>
                                <span
                                    style={{
                                        fontSize: 13,
                                        color: '#8A8A8A',
                                        marginBottom: 3,
                                    }}
                                >
                                Введите номер телефона
                            </span>
                                <TextField
                                    value={phone}
                                    variant={'outlined'}
                                    style={{ width: 300 }}
                                    placeholder='Введите номер'
                                    inputProps={{
                                        style: {
                                            color: '#10346A',
                                            fontWeight: 500,
                                        },
                                    }}
                                    error={err}
                                    onChange={(event) => setPhone(event.target.value)}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position={'end'}>
                                                <X
                                                    style={{
                                                        color: '#10346A',
                                                        cursor: 'pointer',
                                                        opacity:
                                                            phone.length
                                                                ? 1
                                                                : 0,
                                                    }}
                                                    width={15}
                                                    height={15}
                                                    onClick={() =>
                                                        setPhone('')
                                                    }
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormControl>
                        </>
                    </>
                ) : found ? (
                    <>
                        <Typography variant={'h5'}>
                            Учётная запись с таким номером телефона уже
                            существует
                        </Typography>
                        <div style={{ display: 'flex' }}>
                            <DialogContentText
                                style={{
                                    marginTop: '10px',
                                    fontSize: 15,
                                }}
                            >
                                Имя пользователя:
                            </DialogContentText>
                            <span
                                style={{
                                    marginLeft: 3,
                                    marginTop: '10px',
                                    color: '#000',
                                    fontSize: 15,
                                }}
                            >
                                {flatOwnersStore.foundUser.fullName}
                            </span>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <DialogContentText
                                style={{
                                    fontSize: 15,
                                }}
                            >
                                Номер телефона:
                            </DialogContentText>
                            <span
                                style={{
                                    marginLeft: 3,
                                    color: '#000',
                                    fontSize: 15,
                                }}
                            >
                                {phone.replace(
                                    /(\d{1,3})(\d{3})(\d{3})(\d{2})(\d{2})/,
                                    '$1 ($2) $3-$4-$5',
                                )}
                            </span>
                        </div>
                        {!flatOwnersStore.foundUser.fullAddresses.length ? (
                            <DialogContentText
                                style={{
                                    fontSize: 15,
                                }}
                            >
                                Не удалось определить адрес пользователя
                            </DialogContentText>
                        ) : flatOwnersStore.foundUser.fullAddresses.length ===
                        1 ? (
                            <div style={{ display: 'flex' }}>
                                <DialogContentText
                                    style={{
                                        fontSize: 15,
                                    }}
                                >
                                    Адрес:
                                </DialogContentText>
                                <span
                                    style={{
                                        marginLeft: 3,
                                        color: '#000',
                                        fontSize: 15,
                                    }}
                                >
                                    {flatOwnersStore.foundUser
                                            .fullAddresses[0] ||
                                        'Не удалось определить'}
                                </span>
                            </div>
                        ) : (
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <DialogContentText
                                    style={{
                                        fontSize: 15,
                                    }}
                                >
                                    Адресы найденных квартир:
                                </DialogContentText>
                                <ul style={{ marginTop: 3, marginLeft: -15 }}>
                                    {flatOwnersStore.foundUser.fullAddresses.map(
                                        (i) => (
                                            <li
                                                style={{
                                                    marginLeft: 3,
                                                    color: '#000',
                                                    fontSize: 15,
                                                }}
                                            >
                                                {i || 'Не удалось определить'}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        )}
                    </>
                ) : null}
            </DialogContent>
            <DialogActions>
                {base ? (
                    <>
                        <Button color='primary' variant='text' onClick={close}>
                            Закрыть
                        </Button>
                        <Button variant={'contained'} onClick={checkPhone}>
                            Пригласить
                        </Button>
                    </>
                ) : found ? (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            width: '100%',
                        }}
                    >
                        <Button
                            color='primary'
                            variant='text'
                            style={{ marginLeft: 1 }}
                            onClick={() => {
                                setBase(true);
                                setFound(false);
                            }}
                        >
                            Проверить другой номер
                        </Button>
                        <div>
                            <Button
                                variant={'text'}
                                onClick={close}
                                style={{ marginRight: 5 }}
                            >
                                Закрыть
                            </Button>
                            <Button variant={'contained'} onClick={inviteUser}>
                                Отправить приглашение
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            width: '100%',
                        }}
                    >
                        <Button
                            color='primary'
                            variant='text'
                            style={{ marginLeft: 1 }}
                            onClick={() => {
                                setBase(true);
                                setFound(false);
                            }}
                        >
                            Проверить другой номер
                        </Button>
                        <div>
                            <Button color='primary' variant='text' onClick={close}>
                                Закрыть
                            </Button>
                            <Button variant={'contained'} onClick={inviteUser}>
                                Отправить
                            </Button>
                        </div>
                    </div>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default observer(InvitationModal);
