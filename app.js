import express from 'express';
import cors from 'cors';

import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // use to parse form data 

//routes
app.use('/api/v1/users' , userRoutes);

app.get('/' , (req ,res) => {
    res.json({message : 'welcome to estpl api!!'})
})

export default app;