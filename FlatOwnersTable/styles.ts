import styled from 'styled-components';
import { Paper } from 'common/components/libs';
import { Table, TableCell, TableRow } from '@mui/material';

export const StyledPaper = styled(Paper)({
    marginTop: 20,
});

export const StyledTable = styled(Table)({
    marginTop: 20,
});

export const PhoneContainer = styled.div({
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '4px 8px',
    backgroundColor: '#f5f5f5',
    borderRadius: '16px',
    width: 'fit-content',
    '& .MuiSvgIcon-root': {
        color: '#2A73FF',
    }
});

export const StyledHeaderCell = styled(TableCell)({
    padding: '12px 16px',
    fontWeight: 'bold',
});

export const StyledTableRow = styled(TableRow)({
    backgroundColor: '#fff',
    transition: 'background-color 0.2s ease',
    borderWidth: 1,
    borderColor: '#fff',
    '&:hover': {
        backgroundColor: '#F1F6FC',
    },
});

export const ClickableTableCell = styled(TableCell)({
    cursor: 'pointer',
});

export const PaymentCodeContainer = styled.div({
    alignItems: 'center',
    display: 'flex',
});

export const IconWrapper = styled.span({
    width: 15,
    height: 15,
});

export const PaymentCodeText = styled.span({
    color: '#2A73FF',
    marginLeft: 5,
});

export const OwnerTableCell = styled(TableCell)({
    border: 'none',
});

export const PhoneTableCell = styled(TableCell)({
    border: 'none',
    padding: '4px 0',
});
