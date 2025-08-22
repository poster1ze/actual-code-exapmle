import React, { useContext, useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import { X } from 'react-feather';
import { HouseFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/HouseFilter';
import { FlatNumberFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/FlatNumberFilter';
import { OwnerFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/OwnerFilter';
import { ContactsFilter } from 'modules/maintainer/pages/FlatOwners/filterComponents/ContactsFilter';
import { AllFiltersModal } from 'modules/maintainer/pages/FlatOwners/forms/AllFiltersModal';
import { SearchMenu } from 'modules/maintainer/pages/FlatOwners/Filters/Menu';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import {
    Container,
    FiltersColumn,
    FiltersRow,
    FiltersGroup,
    ResetButton,
    AllFiltersButton,
    ButtonsGroup
} from 'modules/maintainer/pages/FlatOwners/Filters/styles';

interface FiltersProps {
    setCurrentPage: (page: number) => void;
    update?: () => void;
}

export const Filters: React.FC<FiltersProps> = observer(({ setCurrentPage, update }) => {
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const houseId = flatOwnersStore.currentHouseId || null;
    const [allFiltersModalOpen, setAllFiltersModalOpen] = useState(false);

    const resetFilters = () => {
        setCurrentPage(1);
        flatOwnersStore.resetFilters();
    };

    const hasActiveFilters = () => {
        return !!(
            flatOwnersStore.currentHouseId ||
            flatOwnersStore.flatNumberSearchText ||
            flatOwnersStore.flatOwnerNameSearchText ||
            flatOwnersStore.flatOwnerPhoneNumberSearchText ||
            flatOwnersStore.paymentCodeSearchText ||
            flatOwnersStore.floor ||
            flatOwnersStore.section
        );
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [flatOwnersStore.currentHouseId, setCurrentPage]);

    return (
        <Container>
            <FiltersColumn>
                <FiltersRow>
                    <FiltersGroup>
                        <HouseFilter />
                        <FlatNumberFilter
                            value={flatOwnersStore.flatNumberSearchText}
                            onChange={(value) => {
                                setCurrentPage(1);
                                flatOwnersStore.setFlatNumberSearchText(value);
                            }}
                            houseId={houseId}
                        />
                        <OwnerFilter
                            value={flatOwnersStore.flatOwnerNameSearchText}
                            onChange={(value) => {
                                setCurrentPage(1);
                                flatOwnersStore.setFlatOwnerNameSearchText(value);
                            }}
                            houseId={houseId}
                        />
                        <ContactsFilter
                            value={flatOwnersStore.flatOwnerPhoneNumberSearchText}
                            onChange={(value) => {
                                setCurrentPage(1);
                                flatOwnersStore.setFlatOwnerPhoneNumberSearchText(value);
                            }}
                            houseId={houseId}
                        />
                    </FiltersGroup>
                    <ButtonsGroup>
                        <AllFiltersButton
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={() => setAllFiltersModalOpen(true)}
                        >
                            Все фильтры
                        </AllFiltersButton>
                        {flatOwnersStore.currentHouseId ? (
                            <SearchMenu
                                houseId={flatOwnersStore.currentHouseId}
                            />
                        ) : null}
                    </ButtonsGroup>
                </FiltersRow>
                {hasActiveFilters() && (
                    <ResetButton onClick={resetFilters}>
                        <X size={16} />
                        <span>Сбросить фильтры</span>
                    </ResetButton>
                )}
            </FiltersColumn>
            <AllFiltersModal
                open={allFiltersModalOpen}
                onClose={() => setAllFiltersModalOpen(false)}
                onApply={() => {
                    setCurrentPage(1);
                    if (update) {
                        update();
                    }
                }}
            />
        </Container>
    );
});
