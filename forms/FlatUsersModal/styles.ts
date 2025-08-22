import styled from 'styled-components';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Table,
    TableCell,
    TableHead,
    TableRow,
} from '@mui/material';

export const StyledDialog = styled(Dialog)`
    & .MuiDialog-paper {
        width: 100%;
    }
`;

export const StyledDialogTitle = styled(DialogTitle)`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const StyledDialogContent = styled(DialogContent)``;

export const StyledDialogActions = styled(DialogActions)``;

export const StyledTable = styled(Table)`
    margin-top: 20px;
`;

export const StyledTableHead = styled(TableHead)``;

export const StyledTableRow = styled(TableRow)``;

export const StyledTableCell = styled(TableCell)``;

export const ActionButton = styled(Button)``;

export const CloseButton = styled(Button)``;

export const SaveButton = styled(Button)``;
