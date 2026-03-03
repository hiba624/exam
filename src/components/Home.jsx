import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Grid,
  Container
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const res = await axios.get("http://localhost:3001/get");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete("http://localhost:3001/delete/${id}");
      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={3}>
        {Array.isArray(blogs) &&
          blogs.map((item) => (
            <Grid item xs={12} md={4} key={item._id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={item.img_url}
                />
                <CardContent>
                  <Typography variant="h6">
                    {item.title}
                  </Typography>
                  <Typography variant="body2">
                    {item.content}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    color="secondary"
                    variant="contained"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </Button>
                  <Button
                    color="secondary"
                    variant="contained"
                    onClick={() =>
                      navigate("/add", { state: item })
                    }
                  >
                    Update
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
};

export default Home;