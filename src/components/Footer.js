import React from 'react';
import { Box, Typography, IconButton, TextField, Button } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: 'rgba(35,43,43,0.85)',
        color: '#fff',
        p: 3,
        mt: 5,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '2px solid #8B5C2A'
      }}
    >
      <Box>
        <IconButton color="secondary">
          <EmailIcon />
        </IconButton>
        <Typography variant="body1" component="span" sx={{ ml: 1 }}>
          kanombechurch@email.com
        </Typography>
        <IconButton color="secondary" sx={{ ml: 2 }}>
          <PhoneIcon />
        </IconButton>
        <Typography variant="body1" component="span" sx={{ ml: 1 }}>
          +250 123 456 789
        </Typography>
        <IconButton color="secondary" sx={{ ml: 2 }}>
          <LocationOnIcon />
        </IconButton>
        <Typography variant="body1" component="span" sx={{ ml: 1 }}>
          Kanombe, Kigali, Rwanda
        </Typography>
      </Box>
      <Box sx={{ mt: { xs: 2, md: 0 } }}>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Request message"
          sx={{ backgroundColor: '#fff', borderRadius: 1, mr: 1 }}
          InputProps={{ style: { color: '#000' } }} // <-- ensure black text
        />
        <Button variant="contained" color="secondary">
          Send
        </Button>
      </Box>
    </Box>
  );
}

export default Footer;