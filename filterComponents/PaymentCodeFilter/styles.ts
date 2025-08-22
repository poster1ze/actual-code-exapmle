import { InputAdornment } from '@mui/material';
import { FormControl, TextField } from 'common/components/libs';
import styled from 'styled-components';

export const StyledFormControl = styled(FormControl)({
    margin: '8px 16px',
});

export const PaymentCodeLabel = styled.span({
    fontSize: 13,
    color: '#8A8A8A',
    marginBottom: 3,
});

export const StyledTextField = styled(TextField)({
    width: 250,
    '& input': {
        color: '#10346A',
        fontWeight: 500,
    },
});

export const StyledInputAdornment = styled(InputAdornment)({
    cursor: 'pointer',
});
