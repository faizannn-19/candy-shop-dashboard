const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const Candy = require("./models/candy");
const candyRoutes = require("./routes/candy");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use("/items", candyRoutes);

sequelize
  .sync()
  .then(() => {
    console.log("Database connected successfully");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch((err) => console.log(err));
