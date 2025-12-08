import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
// import connectDB from "./Database/database.js";
import cors from 'cors';
// import { loadCSV } from "./utils/loadCSV.js";
import { connectSupabase } from "./Database/database.js";
connectSupabase();

const app = express();
app.use(bodyParser.json({ limit: '100mb' })); // Adjust the limit as needed
app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dotenv.config();
// connectDB();

// Example test route
app.get("/test", async (req, res) => {
  const { data, error } = await supabase.from("customers").select("*").limit(1);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Supabase Connected!", sample: data });
});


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

import Customers from "./Routes/Customers.js";
app.use("/server/customers", Customers);

// app.listen(4000, () => {
//   console.log("app is listening on port 4000");
// });
app.listen(3000, () => console.log("Server running on port 3000"));
// export default app;
