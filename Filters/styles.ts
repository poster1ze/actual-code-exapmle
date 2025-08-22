import styled from 'styled-components';
import { Button, Paper } from '@mui/material';

export const Container = styled(Paper)(({ theme }) => ({
    borderRadius: 10,
    padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
    gap: 28,
}));

export const FiltersColumn = styled('div')({
    display: 'flex',
    flexDirection: 'column',
});

export const FiltersRow = styled('div')({
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
});

export const FiltersGroup = styled('div')({
    display: 'flex',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
});

export const ResetButton = styled('div')(() => ({
    display: 'inline-flex',
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '10px',
    padding: '3px',
    width: 180,
    marginTop: 5,
    fontSize: '14px',
    fontWeight: 500,
    marginLeft: 15,
    gap: '5px',
    backgroundColor: '#f1f6fc',
    color: '#10346a',
}));

export const ButtonsGroup = styled('div')({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '24px',
});

export const AllFiltersButton = styled(Button)({
    height: '32px',
    borderRadius: '8px',
});
