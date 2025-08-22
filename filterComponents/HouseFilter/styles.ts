import { MenuItem, Radio } from '@mui/material';
import { FormControl } from 'common/components/libs';
import CustomSelect from 'modules/customComponents/CustomSelect';
import styled from 'styled-components';

export const StyledFormControl = styled(FormControl)({
    minWidth: 250,
    maxWidth: 250,
    margin: '8px 16px',
});

export const AddressLabel = styled.span({
    fontSize: 13,
    color: '#8A8A8A',
    marginBottom: 3,
});

export const StyledCustomSelect = styled(CustomSelect)({
    flex: 1,
    minWidth: 250,
    maxWidth: 250,
    color: '#10346A',
    fontWeight: 500,
});

export const StyledMenuItem = styled(MenuItem).attrs({
    component: 'li'
})({
    maxWidth: '100%',
    whiteSpace: 'normal',
    overflowWrap: 'break-word',
    alignItems: 'flex-start',
});

export const StyledRadio = styled(Radio)({
    padding: '2.5px',
    marginRight: '6px',
    marginTop: '1.5px',
    '& .MuiSvgIcon-root': {
        fontSize: 15,
    },
});

export const HouseNameSpan = styled.span({
    display: 'inline-block',
    maxWidth: 250,
    wordWrap: 'break-word',
    whiteSpace: 'normal',
});
