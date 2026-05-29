import dotenv from 'dotenv';
dotenv.config()

import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/authRoutes.js'

const app = express();

connectDB();


app.get("/", (req, res) => {
  res.send("App working");
});

app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.use("/api/auth", userRoutes);
app.use("/api/products")
app.use("/api/orders")
app.use("/api/payment")
app.use("/api/analytics")



const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is listening on: http://localhost:${PORT}`);
});


