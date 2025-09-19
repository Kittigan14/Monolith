const express = require("express");
const bodyParser = require("body-parser");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/products", productRoutes);

app.listen(3000, () => console.log("Monolith running on port 3000"));
