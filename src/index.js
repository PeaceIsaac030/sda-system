import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#87ceeb', // skyblue
    },
    secondary: {
      main: '#f5f5dc', // beige
    },
    background: {
      default: '#f5f5dc', // beige
      paper: '#87ceeb',   // skyblue
    },
    text: {
      primary: '#000', // black text
      secondary: '#000',
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);
