import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import * as database from "./config/database";
import Task from "./models/tasks.model";
import mainV1Routes from "./api/v1/routes/index.router";
import bodyParser from "body-parser";

const app: Express = express();
dotenv.config();
const port: number | string = process.env.PORT || 3000;

// cors
// const corsOptions = {
//   origin: "http://example.com",
//   optionsSuccessStatus: 200,
// };

// app.use(cors(corsOptions));
app.use(cors());
// cors

database.connect();
app.use(bodyParser.json());
mainV1Routes(app);

app.listen(port, () => {
  console.log(`Hãy truy cập trang: http://localhost:${port}/api/v1/`);
});
