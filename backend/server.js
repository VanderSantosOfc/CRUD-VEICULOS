const express = require("express");
const cors = require("cors");
const path = require("path");
const pool = require("./db")
const registerRouter = require("./routes/post");
const getRouter = require("./routes/get");
const deleteRouter = require("./routes/delete");
const putRouter = require("./routes/put");

const app = express();
app.use(cors());
app.use(express.json());
app.use(registerRouter);
app.use(getRouter);
app.use(deleteRouter);
app.use(putRouter);
app.use(express.static(path.join(__dirname, "frontend")));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Motor ligado na porta ${PORT}`);
    
});