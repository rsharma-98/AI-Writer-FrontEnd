import React, { useState } from "react";
import { AppBar, Toolbar, Typography, IconButton, Container, TextField, Button, Paper, Box, CircularProgress } from "@mui/material";
import { Brightness4 } from "@mui/icons-material";
import { useThemeContext } from "../context/ThemeContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import axios from "../api/axiosInstance.js";

export default function AISuggestions() {
  const { toggleColorMode } = useThemeContext();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleGenerate = async () => {
    if (!input) return alert('Enter text or keywords');
    setLoading(true);
    try {
      const { data } = await axios.post("/ai/suggest", { text: input });
      // backend returns { success: true, suggestion: "..." }
      setResults([data.suggestion || "No suggestion"]);
    } catch (err) {
      console.error(err);
      alert("AI request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>AI Suggestions</Typography>
            <IconButton color="inherit" onClick={toggleColorMode}><Brightness4 /></IconButton>
          </Toolbar>
        </AppBar>
        <Container sx={{ py: 4 }}>
          <Paper sx={{ p: 3 }}>
            <TextField
              label="Enter keywords or text"
              fullWidth
              multiline
              minRows={3}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerate}>Generate Suggestions</Button>
          </Paper>
          {loading ? (
            <Box sx={{ textAlign: "center", mt: 4 }}><CircularProgress /></Box>
          ) : (
            <Box sx={{ mt: 3 }}>
              {results.map((r, i) => (
                <Paper key={i} sx={{ p: 2, mb: 2 }}>
                  <Typography>{r}</Typography>
                </Paper>
              ))}
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}
