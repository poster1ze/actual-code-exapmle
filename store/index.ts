import { ExecutionStatus } from 'apiCommandsExecutor/api';
import { action, makeAutoObservable, runInAction } from 'mobx';
import { AccountClientModel } from 'services/accounts/models';
import { AccountRole } from 'services/accounts/types';
import {
    getFlatOwners,
    codeLinkPaymentCodeToFlat,
    updatePaymentCode,
    updateFlatOwner,
} from 'services/flatOwners';
import {
    DomilendResponse,
    DomilendResult,
    FlatInfo,
} from 'services/flatOwners/models';
import { getFlatsWithCounting } from 'services/flatSearch';
import { FlatWithCounting } from 'services/flatSearch/models';
import { createHouseResidentInvite, getHouseResidentByPhone, getUsersData } from 'services/flatUsers';
import { HouseResidentInvitationInfo } from 'services/flatUsers/models';
import {
    HouseResidentInvitationsGetHouseResidentByPhoneRequest
} from 'services/flatUsers/requestsResponses';
import { getSystemObjects } from 'services/systemObjects';
import {
    SystemObjectT,
    SystemObjectType,
} from 'services/systemObjects/types';
import { SectionsResponse } from 'services/systemObjects/models';

export class FlatOwnersStore {
    flatOwnersInfo: FlatInfo[] = [];
    total = 0;
    currentHouseId: number = null;
    id2SystemObjectMap: { [s: string]: SystemObjectT } = {};
    currentOwnersInfo: FlatInfo;
    paymentCodeModal = false;
    flatUsersModal = false;
    usersData: AccountClientModel[] = [];
    domilendResponse: DomilendResponse;
    domilendResult: DomilendResult;
    invitationModal = false;
    foundUser: HouseResidentInvitationInfo;
    houseIdInv: number = null;
    flatIdInv: FlatWithCounting;
    paymentCodeInv: string = '';
    flats: FlatWithCounting[] = [];
    searchItem: FlatWithCounting;
    sectionsWithFloors: SectionsResponse[] = [];

    flatNumberSearchText: string = '';
    flatOwnerNameSearchText: string = '';
    flatOwnerPhoneNumberSearchText: string = '';
    paymentCodeSearchText: string = '';
    floor: number = null;
    section: number = null;

    constructor() {
        makeAutoObservable(this);
    }

    async getFlatOwners(skip: number, limit: number) {
        const flatFilter = this.floor || this.section || this.flatNumberSearchText
            ? {
                flatNumberSearchText: this.flatNumberSearchText || null,
                floor: this.floor,
                section: this.section
            }
            : null;

        const response = await getFlatOwners({
            flatFilter,
            flatOwnerNameSearchText: this.flatOwnerNameSearchText || null,
            flatOwnerPhoneNumberSearchText: this.flatOwnerPhoneNumberSearchText || null,
            houseId: this.currentHouseId,
            paymentCodeSearchText: this.paymentCodeSearchText || null,
            limit: limit,
            skip: skip,
        });
        this.setFlatOwnersInfo(response.flatOwnerInfoList);
        this.setTotal(response.total);
        return {
            err: response.executionStatus !== 'Finished',
        };
    }

    async getSystemObjects(orgBranchIds: number[]) {
        const response = await getSystemObjects({
            types: [SystemObjectType.House],
            organizationBranchesIds: orgBranchIds,
        });
        runInAction(() => {
            const map = {};
            Object.entries(response.systemObjectsByParentId).forEach((arr) => {
                arr[1].forEach((item) => {
                    map[item.id] = item;
                });
            });
            this.id2SystemObjectMap = map;
        });
    }

    async codeLinkPaymentCodeToFlat(paymentCode: string, flatId?: number) {
        const response = await codeLinkPaymentCodeToFlat({
            flatId: flatId ? flatId : this.currentOwnersInfo.flatId,
            paymentCode: paymentCode,
        });
        if (response.executionStatus === ExecutionStatus.finished) {
            return { isError: false };
        }
        return { isError: true, errDescription: response.message };
    }

    async updatePaymentCodeToFlat(paymentCode: string, flatId?: number) {
        const response = await updatePaymentCode({
            flatId: flatId ? flatId : this.currentOwnersInfo.flatId,
            paymentCode,
        });

        if (response.executionStatus === ExecutionStatus.finished) {
            return { isError: false };
        }
        return { isError: true, errDescription: response.message };
    }

    async updateFlatOwner() {
        const response = await updateFlatOwner({
            flatId: this.currentOwnersInfo.flatId,
            newFlatOwners: this.currentOwnersInfo.flatOwners.map((i) => {
                return {
                    id: i.id,
                    percentageShare: i.percentageShare,
                };
            }),
        });
        return response === null;
    }

    async getHouseResidents() {
        const response = await getUsersData({
            flatId: this.currentOwnersInfo.flatId,
            roles: [AccountRole.HouseResident],
        });
        this.usersData = response.accounts;
    }

    async getHouseResidentByPhone(
        params: HouseResidentInvitationsGetHouseResidentByPhoneRequest,
    ) {
        const response = await getHouseResidentByPhone({
            phone: params.phone,
        });
        this.foundUser = response.houseResidentInvitationInfo;
    }

    async inviteUser(phone: string) {
        const response = await createHouseResidentInvite({
            flatId: this.flatIdInv.id,
            phone: phone,
        });
        if (response.executionStatus === ExecutionStatus.finished) {
            return { isError: false };
        }
        return { isError: true, errDescription: response.message };
    }

    async getFlatsWithCounting() {
        const response = await getFlatsWithCounting({
            houseId: this.houseIdInv,
            searchText: this.searchItem ? this.searchItem.name : '',
        });
        this.setFlatsWithCounting(
            response.flats.sort((a, b) => {
                if (isNaN(parseInt(a.name[0])) && isNaN(parseInt(b.name[0]))) {
                    return (
                        parseInt(a.name.replace(/\D/g, '')) -
                        parseInt(b.name.replace(/\D/g, ''))
                    );
                } else if (
                    !isNaN(parseInt(a.name[0])) &&
                    isNaN(parseInt(b.name[0]))
                ) {
                    return -1;
                } else if (
                    isNaN(parseInt(a.name[0])) &&
                    !isNaN(parseInt(b.name[0]))
                ) {
                    return 1;
                } else {
                    return (
                        parseInt(a.name.replace(/\D/g, '')) -
                        parseInt(b.name.replace(/\D/g, ''))
                    );
                }
            }),
        );
    }

    @action
    setSectionsAndFloors(sectionsWithFloors: SectionsResponse[]) {
        this.sectionsWithFloors = sectionsWithFloors;
    }

    @action
    setPaymentCode(pc: string) {
        this.paymentCodeInv = pc;
    }

    @action
    resetPaymentCode() {
        this.paymentCodeInv = '';
    }

    @action
    setFlatsWithCounting(flats: FlatWithCounting[]) {
        this.flats = flats;
    }

    @action
    openInvitationModal() {
        this.invitationModal = true;
    }

    @action
    closeInvitationModal() {
        this.invitationModal = false;
        setTimeout(
            action(() => {
                this.houseIdInv = undefined;
                this.flats = [];
                this.flatIdInv = undefined;
                this.paymentCodeInv = '';
                this.searchItem = undefined;
            }),
            300
        );
    }

    @action
    openPaymentCodeModal(flatOwner: FlatInfo) {
        this.setOwnersInfo(flatOwner);
        this.paymentCodeModal = true;
    }

    @action
    updateFlatOwners() {
        this.setFlatOwnersInfo(
            this.flatOwnersInfo.map((i) =>
                i.flatId === this.currentOwnersInfo.flatId
                    ? this.currentOwnersInfo
                    : i,
            ),
        );
    }

    @action
    setFlatIdInv(flat: FlatWithCounting) {
        this.flatIdInv = flat;
        this.setPaymentCode(flat.paymentCode ? String(flat.paymentCode) : '');
    }

    @action
    resetFlatIdInv() {
        this.flatIdInv = undefined;
    }

    @action
    setHouseIdInv(id: number) {
        this.houseIdInv = id;
        this.flatIdInv = undefined;
        this.paymentCodeInv = '';
        this.searchItem = undefined;
        this.getFlatsWithCounting();
    }

    @action
    resetHouseIdInv() {
        this.houseIdInv = null;
    }

    @action
    setOwnersInfo(ownersInfo: FlatInfo) {
        this.currentOwnersInfo = ownersInfo;
    }

    @action
    closePaymentCodeModal() {
        this.paymentCodeModal = false;
    }

    @action
    openFlatUsersModal(flatOwner: FlatInfo) {
        this.currentOwnersInfo = flatOwner;
        this.flatUsersModal = true;
    }

    @action
    closeFlatUserModal() {
        this.flatUsersModal = false;
    }

    @action
    setHouseId(id: number) {
        this.currentHouseId = id;
        this.section = null;
        this.floor = null;
    }

    @action
    setFlatOwnersInfo(flatOwnersInfo: FlatInfo[]) {
        this.flatOwnersInfo = flatOwnersInfo;
    }

    @action
    setTotal(total: number) {
        this.total = total;
    }

    @action
    cleanStore() {
        this.resetDomilendResponse();
        this.resetDomilendResult();
        this.currentHouseId = null;
        this.flatOwnersInfo = [];
    }

    @action
    setDomilendResponse(response: DomilendResponse) {
        response.domilandResult.flatsWithoutMeasurement =
            response.domilandResult.flatsWithoutMeasurement.sort((a, b) => {
                if (
                    isNaN(parseInt(a.flatName[0])) &&
                    isNaN(parseInt(b.flatName[0]))
                ) {
                    return (
                        parseInt(a.flatName.replace(/\D/g, '')) -
                        parseInt(b.flatName.replace(/\D/g, ''))
                    );
                } else if (
                    !isNaN(parseInt(a.flatName[0])) &&
                    isNaN(parseInt(b.flatName[0]))
                ) {
                    return -1;
                } else if (
                    isNaN(parseInt(a.flatName[0])) &&
                    !isNaN(parseInt(b.flatName[0]))
                ) {
                    return 1;
                } else {
                    return (
                        parseInt(a.flatName.replace(/\D/g, '')) -
                        parseInt(b.flatName.replace(/\D/g, ''))
                    );
                }
            });
        this.domilendResponse = response;
    }

    @action
    setDomilendResult(result: DomilendResult) {
        this.domilendResult = result;
    }

    @action
    resetDomilendResult() {
        this.domilendResult = undefined;
    }

    @action
    resetDomilendResponse() {
        this.domilendResponse = undefined;
    }

    @action
    setFlatNumberSearchText(value: string) {
        this.flatNumberSearchText = value;
    }

    @action
    setFlatOwnerNameSearchText(value: string) {
        this.flatOwnerNameSearchText = value;
    }

    @action
    setFlatOwnerPhoneNumberSearchText(value: string) {
        this.flatOwnerPhoneNumberSearchText = value;
    }

    @action
    setPaymentCodeSearchText(value: string) {
        this.paymentCodeSearchText = value;
    }

    @action
    setFloor(value: number) {
        this.floor = value;
    }

    @action
    setSection(value: number) {
        this.section = value;
    }

    @action
    resetFilters() {
        this.flatNumberSearchText = '';
        this.flatOwnerNameSearchText = '';
        this.flatOwnerPhoneNumberSearchText = '';
        this.paymentCodeSearchText = '';
        this.floor = null;
        this.section = null;
        this.currentHouseId = null;
        this.sectionsWithFloors = [];
    }
}

const flatOwnersStore = new FlatOwnersStore();

export default flatOwnersStore;
