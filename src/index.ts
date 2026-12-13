import express from "express";
import router from "./routes/routes.js";

const app = express();
const PORT = 9000;

app.use("/", router);

app.listen(PORT, () => {
  console.log(`server is up and running on port: ${PORT}`);
});
