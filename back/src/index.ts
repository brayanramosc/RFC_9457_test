import express, { type Express } from "express";
import routes from "./routes/index.ts";
import morgan from "morgan";
import cors from "cors";

const app: Express = express();
const PORT = 3000;

app.disable("x-powered-by");
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`App listening on port: ${PORT}`);
});
