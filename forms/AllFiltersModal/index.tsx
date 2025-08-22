import React, { useContext, useState, useEffect } from 'react';
import { Button } from '@mui/material';
import { observer } from 'mobx-react';
import { ModalHouseFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter/ModalHouseFilter';
import { FlatNumberFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/FlatNumberFilter';
import { OwnerFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/OwnerFilter';
import { ContactsFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/ContactsFilter';
import { PaymentCodeFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/PaymentCodeFilter';
import { SectionFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/SectionFilter';
import { FloorFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/FloorFilter';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { useSectionsAndFloors } from 'modules/maintainer/pages/FlatOwners/hooks/useSectionsAndFloors';
import { getSectionsAndFloors } from 'services/systemObjects';
import {
    StyledDialog,
    StyledDialogTitle,
    StyledDialogContent,
    StyledDialogActions,
    FilterGroup,
    FilterGroupTitle,
    FilterRow,
    ApplyButton
} from 'modules/maintainer/pages/FlatOwners/forms/AllFiltersModal/styles';

interface AllFiltersModalProps {
    open: boolean;
    onClose: () => void;
    onApply: () => void;
}

export const AllFiltersModal: React.FC<AllFiltersModalProps> = observer(({
    open,
    onClose,
    onApply
}) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);

    const [localHouseId, setLocalHouseId] = useState(flatOwnersStore.currentHouseId);
    const [localFlatNumber, setLocalFlatNumber] = useState(flatOwnersStore.flatNumberSearchText);
    const [localFlatOwner, setLocalFlatOwner] = useState(flatOwnersStore.flatOwnerNameSearchText);
    const [localContactsFilter, setLocalContactsFilter] = useState(flatOwnersStore.flatOwnerPhoneNumberSearchText);
    const [localPaymentCode, setLocalPaymentCode] = useState(flatOwnersStore.paymentCodeSearchText);
    const [localFloor, setLocalFloor] = useState(flatOwnersStore.floor);
    const [localSection, setLocalSection] = useState(flatOwnersStore.section);

    useSectionsAndFloors(localHouseId);

    useEffect(() => {
        setLocalSection(null);
        setLocalFloor(null);

        if (localHouseId) {
            const fetchSectionsAndFloors = async () => {
                try {
                    const response = await getSectionsAndFloors({
                        houseId: localHouseId
                    });

                    if (response.executionStatus === 'Finished') {
                        flatOwnersStore.setSectionsAndFloors(response.sections);
                    }
                } catch (err) {
                    console.error('Error fetching sections and floors:', err);
                }
            };

            fetchSectionsAndFloors();
        }
    }, [localHouseId, flatOwnersStore]);

    useEffect(() => {
        if (open) {
            setLocalHouseId(flatOwnersStore.currentHouseId);
            setLocalFlatNumber(flatOwnersStore.flatNumberSearchText);
            setLocalFlatOwner(flatOwnersStore.flatOwnerNameSearchText);
            setLocalContactsFilter(flatOwnersStore.flatOwnerPhoneNumberSearchText);
            setLocalPaymentCode(flatOwnersStore.paymentCodeSearchText);
            setLocalFloor(flatOwnersStore.floor);
            setLocalSection(flatOwnersStore.section);
        }
    }, [open, flatOwnersStore]);

    const handleApply = () => {
        if (localHouseId !== flatOwnersStore.currentHouseId) {
            flatOwnersStore.setHouseId(localHouseId);
        }
        flatOwnersStore.setFlatNumberSearchText(localFlatNumber);
        flatOwnersStore.setFlatOwnerNameSearchText(localFlatOwner);
        flatOwnersStore.setFlatOwnerPhoneNumberSearchText(localContactsFilter);
        flatOwnersStore.setPaymentCodeSearchText(localPaymentCode);
        flatOwnersStore.setFloor(localFloor);
        flatOwnersStore.setSection(localSection);
        onApply();
        onClose();
    };

    return (
        <StyledDialog
            open={open}
            onClose={onClose}
            aria-labelledby="all-filters-dialog-title"
        >
            <StyledDialogTitle id="all-filters-dialog-title">
                Все фильтры
            </StyledDialogTitle>
            <StyledDialogContent>
                <FilterGroup>
                    <FilterGroupTitle>Помещение</FilterGroupTitle>
                    <FilterRow>
                        <ModalHouseFilter
                            value={localHouseId}
                            onChange={setLocalHouseId}
                        />
                        <SectionFilter
                            value={localSection}
                            onChange={setLocalSection}
                            houseId={localHouseId}
                        />
                        <FloorFilter
                            value={localFloor}
                            onChange={setLocalFloor}
                            houseId={localHouseId}
                            sectionValue={localSection}
                        />
                    </FilterRow>
                    <FilterRow>
                        <FlatNumberFilter
                            value={localFlatNumber}
                            onChange={setLocalFlatNumber}
                            houseId={localHouseId}
                        />
                    </FilterRow>
                </FilterGroup>
                <FilterGroup>
                    <FilterGroupTitle>Собственники</FilterGroupTitle>
                    <FilterRow>
                        <OwnerFilter
                            value={localFlatOwner}
                            onChange={setLocalFlatOwner}
                            houseId={localHouseId}
                        />
                        <ContactsFilter
                            value={localContactsFilter}
                            onChange={setLocalContactsFilter}
                            houseId={localHouseId}
                        />
                        <PaymentCodeFilter
                            value={localPaymentCode}
                            onChange={setLocalPaymentCode}
                            houseId={localHouseId}
                        />
                    </FilterRow>
                </FilterGroup>
            </StyledDialogContent>
            <StyledDialogActions>
                <Button onClick={onClose} color="primary" variant="outlined">
                    Отмена
                </Button>
                <ApplyButton
                    onClick={handleApply}
                    color="primary"
                    variant="contained"
                >
                    Применить
                </ApplyButton>
            </StyledDialogActions>
        </StyledDialog>
    );
});
