import express from 'express';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();
let db;
//const client = new MongoClient(process.env.MONGODB_URI)
//    .connect()
async function connectDB(){
    try{
        const client = await MongoClient.connect(process.env.MONGODB_URI);
        db = client.db(process.env.MONGODB_DBNAME);
        console.log('Connected to MongoDb');
    }
    catch(err){
        console.error('Failed to connect to MongoDb', err);
    }
}

//deploying server
const app = express(); 
app.use(express.json());
const PORT = process.env.PORT || 3000;

//get,post, put, patch, delete
app.get('/' , (req, res ) => {
    res.status(200).json({ 
        message: "Wieee"
    })
}) 

app.post("/customer", async (req, res) => {
    //name, adress, email, contact 
    const { name, address, email, contact } = req.body;

    const client = MongoClient(process.env.MONGODB_URI);
    const db =client.db(process.env.MONGODB_DBNAME);
    const collection = db.collection("customers");
    const customer = await collection.insertOne({
        names, address, email, contact
    })

    res.status(201).json({
        message: "Customer created successfully",
        data: customer
    })

});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`); 
    });
});