const mongoose = require("mongoose");
mongoose
  .connect("mongodb+srv://hiba@cluster0.b6rmazw.mongodb.net/?appName=Cluster0"
   
  )
  .then(() => {
    console.log("Connect to DB");
  })
  .catch((error) => {
    console.log(error);
  });