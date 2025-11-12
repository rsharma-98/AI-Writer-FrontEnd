import React, { useEffect, useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  CircularProgress
} from "@mui/material";
import { Brightness4, Search as SearchIcon } from "@mui/icons-material";
import { useThemeContext } from "../context/ThemeContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import axios from "../api/axiosInstance.js";
import EditorDialog from "../components/EditorDialog.jsx";

export default function Dashboard() {
  const { toggleColorMode } = useThemeContext();

  // articles + UI states
  const [articles, setArticles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);

  // search
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const debounceRef = useRef(null);

  const load = async (q = "") => {
    setLoading(true);
    try {
      // backend expects /articles?search=...
      const { data } = await axios.get("/articles" + (q ? `?search=${encodeURIComponent(q)}` : ""));
      setArticles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load articles", err);
      alert("Failed to load articles");
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  useEffect(() => {
    // initial load
    load();
    // cleanup debounce on unmount
    return () => clearTimeout(debounceRef.current);
  }, []);

  // debounce search input
  useEffect(() => {
    // don't trigger search immediately on each keystroke
    setSearching(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      load(query.trim());
    }, 450); // 450ms debounce
  }, [query]);

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Articles Dashboard
            </Typography>

            {/* Search field in the topbar */}
            <Box sx={{ mr: 2, width: { xs: "140px", sm: "280px" } }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Search articles..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <IconButton color="inherit" onClick={toggleColorMode}>
              <Brightness4 />
            </IconButton>
          </Toolbar>
        </AppBar>

        <Container sx={{ py: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5">My Articles</Typography>
            <Button variant="contained" onClick={() => { setEditing(null); setOpen(true); }}>
              + New Article
            </Button>
          </Box>

          {/* Loading / Searching indicator */}
          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress />
            </Box>
          )}

          {!loading && searching && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CircularProgress size={18} /> <Typography>Searching...</Typography>
            </Box>
          )}

          {!loading && !searching && articles.length === 0 && (
            <Box sx={{ py: 6, textAlign: "center" }}>
              <Typography variant="h6" color="text.secondary">No articles found.</Typography>
              {query ? (
                <Typography color="text.secondary">Try a different keyword or clear the search.</Typography>
              ) : (
                <Typography color="text.secondary">Create your first article using “+ New Article”.</Typography>
              )}
            </Box>
          )}

          <Grid container spacing={2}>
            {articles.map(a => (
              <Grid item xs={12} md={6} lg={4} key={a._id}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <CardContent sx={{ flex: 1 }}>
                    <Typography variant="h6" gutterBottom>{a.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {a.content ? (a.content.length > 220 ? a.content.slice(0, 220) + "..." : a.content) : "(no content)"}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" onClick={() => { setEditing(a); setOpen(true); }}>Edit</Button>
                    <Button size="small" color="error" onClick={async () => {
                      if (!confirm("Delete this article?")) return;
                      try {
                        await axios.delete(`/articles/${a._id}`);
                        // reload after delete (respect current query)
                        load(query.trim());
                      } catch (err) {
                        console.error(err);
                        alert("Delete failed");
                      }
                    }}>Delete</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <EditorDialog open={open} onClose={() => setOpen(false)} article={editing} onSaved={() => load(query.trim())} />
    </Box>
  );
}
