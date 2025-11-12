import React, { useContext } from "react";
import { Drawer, List, ListItem, ListItemText, ListItemIcon, Toolbar, Box, Avatar, Typography, Divider } from "@mui/material";
import { Dashboard, SmartToy, Add, Logout } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  return (
    <Drawer variant="permanent" sx={{ width: 240, flexShrink: 0, [`& .MuiDrawer-paper`]: { width: 240, boxSizing: "border-box" } }}>
      <Toolbar />
      <Box sx={{ overflow: "auto", p:2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap:2, mb:2 }}>
          <Avatar>{(user && user.name && user.name[0]) || 'U'}</Avatar>
          <Box>
            <Typography variant="subtitle1">{(user && user.name) || 'User'}</Typography>
            <Typography variant="caption" color="text.secondary">{(user && user.email) || ''}</Typography>
          </Box>
        </Box>
        <Divider sx={{ mb:2 }} />
        <List>
          <ListItem button onClick={() => navigate("/")}>
            <ListItemIcon><Dashboard /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button onClick={() => navigate("/ai")}>
            <ListItemIcon><SmartToy /></ListItemIcon>
            <ListItemText primary="AI Suggestions" />
          </ListItem>
        </List>
        <Box sx={{ position: "absolute", bottom: 20, width: "100%", px:2 }}>
          <ListItem button onClick={logout}>
            <ListItemIcon><Logout /></ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </Box>
      </Box>
    </Drawer>
  );
}
