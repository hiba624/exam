const express = require("express");
const cors = require("cors");

require("./connection");              // connect DB
const BlogModel = require("./model"); // import model

const app = express();
var PORT = 3001;

app.use(express.json());
app.use(cors());


app.post("/add", async (req, res) => {
  try {
    const newBlog = new BlogModel(req.body);
    await newBlog.save();
    res.send("Blog Added Successfully");
  } catch (error) {
    console.log(error);
    res.status(500).send("Error adding blog");
  }
});

app.get("/get", async (req, res) => {
  try {
    let data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error fetching data");
  }
});


app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
