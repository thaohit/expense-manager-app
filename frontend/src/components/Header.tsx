import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Box from '@mui/material/Box';
import { useThemeMode } from '../lib/muiTheme';
import { Link as RouterLink } from 'react-router-dom';

export default function Header() {
  const { mode, toggle } = useThemeMode();
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ mb: 2 }}>
      <Toolbar>
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
          <RouterLink to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
            <img src="/logo.svg" alt="logo" style={{ width: 36, height: 36, marginRight: 8 }} />
            <Typography variant="h6" component="div">
              Expense Manager
            </Typography>
          </RouterLink>
          <Box>
            <RouterLink to="/" style={{ marginRight: 12 }}>Home</RouterLink>
            <RouterLink to="/categories" style={{ marginRight: 12 }}>Categories</RouterLink>
            <RouterLink to="/expenses" style={{ marginRight: 12 }}>Expenses</RouterLink>
          </Box>
        </Box>
        <IconButton onClick={toggle} color="inherit" aria-label="toggle theme">
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
