import React, { useState, useContext } from "react";
import { Container, TextField, Button, Typography, Paper } from "@mui/material";
import axios from "../api/axiosInstance.js";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Signup() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const { data } = await axios.post("/auth/signup", form);
      // signup returns token and user
      login(data.token, data.user);
      window.location = "/";
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h5">Sign Up</Typography>
        <TextField label="Name" fullWidth margin="normal" name="name" onChange={handleChange} />
        <TextField label="Email" fullWidth margin="normal" name="email" onChange={handleChange} />
        <TextField label="Password" fullWidth margin="normal" type="password" name="password" onChange={handleChange} />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Sign Up</Button>
      </Paper>
    </Container>
  );
}
