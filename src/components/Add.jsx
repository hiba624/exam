import React, { useEffect, useState } from "react";
import { Box, TextField, Button, Container } from "@mui/material";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const [form, setForm] = useState({
    title: "",
    content: "",
    img_url: ""
  });

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state) {
      setForm({
        title: location.state.title,
        content: location.state.content,
        img_url: location.state.img_url
      });
    }
  }, [location.state]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async () => {
    try {
      if (location.state) {
        await axios.put(
          "http://localhost:3001/update/${location.state._id}",
          form
        );
      } else {
        await axios.post(
          "http://localhost:3001/add",
          form
        );
      }
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mt: 5
        }}
      >
        <TextField
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
        <TextField
          label="Content"
          name="content"
          value={form.content}
          onChange={handleChange}
        />
        <TextField
          label="Image URL"
          name="img_url"
          value={form.img_url}
          onChange={handleChange}
        />

        <Button
          variant="contained"
          color="secondary"
          onClick={submitHandler}
        >
          {location.state ? "Update" : "Add"}
        </Button>
      </Box>
    </Container>
  );
};

export default Add;