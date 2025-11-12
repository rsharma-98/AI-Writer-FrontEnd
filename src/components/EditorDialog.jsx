import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from "@mui/material";
import axios from "../api/axiosInstance.js";

export default function EditorDialog({ open, onClose, article, onSaved }) {
  const [title, setTitle] = useState(article?.title || "");
  const [content, setContent] = useState(article?.content || "");

  useEffect(()=> {
    setTitle(article?.title || "");
    setContent(article?.content || "");
  }, [article]);

  const save = async () => {
    try {
      if (article && article._id) {
        await axios.put(`/articles/${article._id}`, { title, content });
      } else {
        await axios.post("/articles", { title, content });
      }
      onSaved();
      onClose();
    } catch (err) {
      alert(err?.response?.data?.error || 'Something went wrong'); 
    }
  };

  const remove = async () => {
    if (!article || !article._id) return;
    if (!confirm("Delete this article?")) return;
    try {
      await axios.delete(`/articles/${article._id}`);
      onSaved();
      onClose();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{article? "Edit Article" : "New Article"}</DialogTitle>
      <DialogContent>
        <TextField label="Title" fullWidth margin="normal" value={title} onChange={e=>setTitle(e.target.value)} />
        <TextField label="Content" fullWidth margin="normal" multiline minRows={8} value={content} onChange={e=>setContent(e.target.value)} />
      </DialogContent>
      <DialogActions>
        {article && <Button color="error" onClick={remove}>Delete</Button>}
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={save}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
