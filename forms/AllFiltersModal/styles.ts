import { Dialog, DialogContent, DialogActions, DialogTitle, Button } from '@mui/material';
import styled from 'styled-components';

export const StyledDialog = styled(Dialog)({
    '& .MuiDialog-paper': {
        width: '95%',
        maxWidth: 950,
        maxHeight: 'calc(100% - 64px)',
    },
});

export const StyledDialogTitle = styled(DialogTitle)({
    padding: '20px 28px',
    paddingLeft: '32px',
    fontWeight: 500,
    fontSize: '18px',
});

export const StyledDialogContent = styled(DialogContent)({
    padding: '24px',
    paddingLeft: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
});

export const StyledDialogActions = styled(DialogActions)({
    padding: '16px 24px',
});

export const FilterGroup = styled.div({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
});

export const FilterGroupTitle = styled.div({
    fontSize: '16px',
    fontWeight: 500,
    color: '#000000',
    paddingLeft: '16px',
    paddingTop: '4px',
});

export const FilterRow = styled.div({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
});

export const ApplyButton = styled(Button)({
    backgroundColor: '#2A73FF',
    '&:hover': {
        backgroundColor: '#1a5cbf',
    },
});
