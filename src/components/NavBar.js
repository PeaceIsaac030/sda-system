import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <AppBar position="static" sx={{ backgroundColor: 'rgba(35,43,43,0.95)' }}>
      <Toolbar>
        <Button color="inherit" component={Link} to="/admin" sx={{ mr: 2 }}>
          Admin
        </Button>
        <Button color="inherit" component={Link} to="/christian" sx={{ mr: 2 }}>
          Christian
        </Button>
        <Button color="inherit" component={Link} to="/visitor">
          Visitor
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;