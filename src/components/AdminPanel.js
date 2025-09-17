import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Button, TextField, Paper, List, ListItem, ListItemText } from '@mui/material';

const mockUsers = [
  { id: 1, name: 'John Doe', role: 'Christian' },
  { id: 2, name: 'Jane Smith', role: 'Visitor' },
];

const mockHelpRequests = [
  { id: 1, message: 'Need prayer support', from: 'Visitor' },
];

function AdminPanel() {
  const [tab, setTab] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [users, setUsers] = useState(mockUsers);
  const [helpRequests, setHelpRequests] = useState(mockHelpRequests);

  const handlePostAnnouncement = () => {
    if (announcement.trim()) {
      setAnnouncements([...announcements, announcement]);
      setAnnouncement('');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ color: '#8B5C2A', mb: 2 }}>Admin Panel</Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Manage Users" />
        <Tab label="Announcements" />
        <Tab label="Help Requests" />
        <Tab label="Add Features" />
      </Tabs>
      {tab === 0 && (
        <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
          <Typography variant="h6">Users</Typography>
          <List>
            {users.map(user => (
              <ListItem key={user.id}>
                <ListItemText primary={user.name} secondary={user.role} />
                <Button color="secondary" variant="outlined" sx={{ ml: 2 }}>Remove</Button>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
      {tab === 1 && (
        <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
          <Typography variant="h6">Post Announcement</Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Write announcement..."
            value={announcement}
            onChange={e => setAnnouncement(e.target.value)}
            sx={{ my: 2, backgroundColor: '#fff', borderRadius: 1 }}
            InputProps={{ style: { color: '#000' } }} // <-- ensure black text
          />
          <Button variant="contained" color="secondary" onClick={handlePostAnnouncement}>Post</Button>
          <Typography variant="h6" sx={{ mt: 3 }}>Announcements</Typography>
          <List>
            {announcements.map((a, i) => (
              <ListItem key={i}>
                <ListItemText primary={a} />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
      {tab === 2 && (
        <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
          <Typography variant="h6">Help Requests</Typography>
          <List>
            {helpRequests.map(req => (
              <ListItem key={req.id}>
                <ListItemText primary={req.message} secondary={req.from} />
                <Button color="secondary" variant="contained" sx={{ ml: 2 }}>Respond</Button>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
      {tab === 3 && (
        <Paper sx={{ p: 2, backgroundColor: 'rgba(35,43,43,0.85)' }}>
          <Typography variant="h6">Add Features</Typography>
          <Typography variant="body2">You can add more features here as needed.</Typography>
        </Paper>
      )}
    </Box>
  );
}

export default AdminPanel;