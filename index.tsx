import React, { useContext, useEffect, useState, useCallback } from 'react';
import { PersonAdd } from '@mui/icons-material';
import { Pagination } from '@mui/lab';
import { FilterByOrgBranch } from 'common/components/FilterByOrgBranch/FilterByOrgBranch';
import { Loader } from 'common/components/Loader';
import { useStores } from 'hooks';
import { observer } from 'mobx-react';
import { throttle } from 'lodash';
import { EmptyState } from 'shared/components/EmptyState';
import FlatUsersModal from 'modules/maintainer/pages/FlatOwners/forms/FlatUsersModal';
import InvitationModal from 'modules/maintainer/pages/FlatOwners/forms/InvitationModal';
import PaymentCodeModal from 'modules/maintainer/pages/FlatOwners/forms/PaymentCodeModal';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { Filters } from 'modules/maintainer/pages/FlatOwners/Filters';
import { FlatOwnersTable } from 'modules/maintainer/pages/FlatOwners/FlatOwnersTable';
import { Container, LoaderContainer, StyledPagination, InviteButton } from 'modules/maintainer/pages/FlatOwners/styles';

export const FlatOwnersPage = () => {
    const { generalStore } = useStores();
    const orgBranchId =
        generalStore.currentOrganizationBranch &&
        generalStore.currentOrganizationBranch.id;
    const flatOwnersStore = useContext(FlatOwnersStoreContext);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const update = useCallback(async () => {
        setLoading(true);
        await flatOwnersStore.getFlatOwners(
            (currentPage - 1) * 50,
            50
        );
        setLoading(false);
    }, [flatOwnersStore, currentPage]);

    const throttledUpdate = useCallback(
        throttle(() => {
            update();
        }, 500),
        [update]
    );

    const handleChangePage = (e, newPage) => {
        e.stopPropagation();
        setCurrentPage(newPage);
    };

    useEffect(() => {
        if (!orgBranchId) return;
        flatOwnersStore.getSystemObjects([orgBranchId]);
        generalStore.setPageTitle('Реестр собственников', [
            <InviteButton
                padding={2}
                margin={3}
                variant='contained'
                size={'small'}
                color='primary'
                onClick={() => flatOwnersStore.openInvitationModal()}
            >
                <PersonAdd  />
                Пригласить жителя
            </InviteButton>,
            <FilterByOrgBranch key='filterByOrgBranch' />,
        ]);
    }, [orgBranchId]);

    useEffect(() => {
        if (!flatOwnersStore.currentHouseId) return;
        throttledUpdate();
    }, [
        flatOwnersStore.currentHouseId,
        flatOwnersStore.flatNumberSearchText,
        flatOwnersStore.flatOwnerNameSearchText,
        flatOwnersStore.flatOwnerPhoneNumberSearchText,
        flatOwnersStore.paymentCodeSearchText,
        flatOwnersStore.section,
        flatOwnersStore.floor,
        currentPage,
        throttledUpdate
    ]);

    const renderContent = () => {
        if (loading) {
            return (
                <LoaderContainer>
                    <Loader />
                </LoaderContainer>
            );
        }

        if (!flatOwnersStore.currentHouseId) {
            return <EmptyState text={'Выберите дом, чтобы увидеть собственников квартир'} />;
        }

        if (flatOwnersStore.flatOwnersInfo.length === 0) {
            return <EmptyState text={'Ничего не найдено'} />;
        }

        return <FlatOwnersTable flatOwnersInfo={flatOwnersStore.flatOwnersInfo} />;
    };

    const renderPagination = () => {
        if (loading || !flatOwnersStore.currentHouseId || flatOwnersStore.total <= 50) {
            return null;
        }

        return (
            <StyledPagination>
                <Pagination
                    count={Math.ceil(flatOwnersStore.total / 50)}
                    page={currentPage}
                    defaultPage={1}
                    color={'primary'}
                    onChange={handleChangePage}
                />
            </StyledPagination>
        );
    };

    return (
        <Container>
            <Filters setCurrentPage={setCurrentPage} update={update} />
            {renderContent()}
            {renderPagination()}
            <PaymentCodeModal update={update} />
            <FlatUsersModal update={update} />
            <InvitationModal update={update} />
        </Container>
    );
};

export default observer(FlatOwnersPage);
