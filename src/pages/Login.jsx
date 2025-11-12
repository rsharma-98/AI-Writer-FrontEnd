import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Container, TextField, Button, Typography, Paper } from "@mui/material";
import axios from "../api/axiosInstance.js";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const { data } = await axios.post("/auth/login", form);
      // backend returns { token, user }
      login(data.token, data.user);
      
      navigate('/');
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h5">Login</Typography>
        <TextField label="Email" fullWidth margin="normal" name="email" onChange={handleChange} />
        <TextField label="Password" fullWidth margin="normal" type="password" name="password" onChange={handleChange} />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Login</Button>
        <Button fullWidth href="/signup" sx={{ mt: 1 }}>Sign Up</Button>
      </Paper>
    </Container>
  );
}
