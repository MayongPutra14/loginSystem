import express from "express";
import mysql from "mysql2";
import env from 'dotenv'
import path from 'path'
import { router } from "./routes/pages.js"
import { router as auth } from "./routes/auth.js"
import { fileURLToPath } from "url"; // helper function for __dirname


const app = express();
const port = 3000;

app.use(express.urlencoded({extended:true}))
app.use(express.json())


// create protecttion with .env
env.config({path: './.env'})

// Use EJS package or template engine
app.set('view engine', 'ejs')

// configuration database
export const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})


// connecting to database
db.connect((error) => {
    if(error){
        console.log(`Error when conecting: ${error}`);
        console.log(error);
    } else{
        console.log('Database Connected Successfully');
    }
})

// Public Directory
// 1. get current path name 
const __filename = fileURLToPath(import.meta.url);
// 2. get directory from __filepath
const __dirname = path.dirname(__filename);
// create variabel for __public direntory
const publicDirectory = path.join(__dirname, 'public')
// use app.use express.static
app.use(express.static(publicDirectory))


// to go somewhre in '/'
app.use('/', router)

// to go somewhre in '/'
app.use('/auth', auth)

app.listen(port, () => {
    console.log (`Server is running on ${port}` )
})