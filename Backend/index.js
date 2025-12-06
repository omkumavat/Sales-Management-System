import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
// import connectDB from "./Database/database.js";
import cors from 'cors';

const app = express();
app.use(bodyParser.json({ limit: '100mb' })); // Adjust the limit as needed
app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dotenv.config();
// connectDB();

app.use(cors({
  origin: '*',  
  methods: ['GET', 'POST', 'PUT', 'DELETE'], 
  allowedHeaders: ['Content-Type'], 
}));

app.get('/', (req, res) => {
  res.send('Hello World')
})

import Search from "./Routes/Search.js";
app.use("/server/search", Search);

app.listen(4000, () => {
  console.log("app is listening on port 4000");
});
// export default app;
