import express from "express";
import router from "#db/api/routes";
const app = express();
export default app;

app.use(express.json());

app.use("/", router);

app.listen(3000, () => console.log("server running on port 3000"));
