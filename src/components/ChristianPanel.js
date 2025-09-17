import React, { useState } from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

const mockAnnouncements = [
  'Sabbath worship at 9:00 AM',
  'Youth meeting on Friday at 6:00 PM',
];

function ChristianPanel() {
  const [announcements] = useState(mockAnnouncements);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ color: '#8B5C2A', mb: 2 }}>Christian Panel</Typography>
      <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
        <Typography variant="h6">Announcements</Typography>
        <List>
          {announcements.map((a, i) => (
            <ListItem key={i}>
              <ListItemText primary={a} />
            </ListItem>
          ))}
        </List>
      </Paper>
      <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)', mt: 3 }}>
        <Typography variant="h6">Other Activities</Typography>
        <Typography variant="body2">Participate in church activities, view schedules, etc.</Typography>
      </Paper>
    </Box>
  );
}

export default ChristianPanel;