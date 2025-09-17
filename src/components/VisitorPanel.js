import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, List, ListItem, ListItemText } from '@mui/material';

const allowedFeatures = [
  'View public announcements',
  'Learn about our church',
];

function VisitorPanel() {
  const [helpMessage, setHelpMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (helpMessage.trim()) {
      setSent(true);
      setHelpMessage('');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ color: '#8B5C2A', mb: 2 }}>Visitor Panel</Typography>
      <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
        <Typography variant="h6">Allowed Features</Typography>
        <List>
          {allowedFeatures.map((f, i) => (
            <ListItem key={i}>
              <ListItemText primary={f} />
            </ListItem>
          ))}
        </List>
      </Paper>
      <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)', mt: 3 }}>
        <Typography variant="h6">Send Help Request</Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type your help request..."
          value={helpMessage}
          onChange={e => setHelpMessage(e.target.value)}
          sx={{ my: 2, backgroundColor: '#fff', borderRadius: 1 }}
          InputProps={{ style: { color: '#000' } }} // <-- ensure black text
        />
        <Button variant="contained" color="secondary" onClick={handleSend}>Send</Button>
        {sent && <Typography color="secondary" sx={{ mt: 2 }}>Request sent!</Typography>}
      </Paper>
    </Box>
  );
}

export default VisitorPanel;