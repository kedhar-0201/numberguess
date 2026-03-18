const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host:"mysql.railway.internal",
    user:"root",
    password:"opHlWNqjEaVHlMPLUVUZWVRcoizEtQAA",
    database:"railway",
    port:"3306"
});

db.connect((err)=>{
    if(err){
        console.log("Database Connection failed");
    }
    else{
        console.log("Database Connected");
    }
});

app.post("/submit",(req,res)=>{
    const { name, email,password, dob, gender, country } = req.body;

    const sql = `
        insert into datails (name, email,password,dob,gender,country)
        Values (?,?,?,?,?,?)
    `;
    db.query(sql,[name,email,password,dob,gender,country],(err)=>{
        if(err){
            console.log(err);
            res.send("Error Saving Data");
        }
        else{
            res.send("Data Saved Successfully");
        }
    });
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM datails WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            console.log(err);
            res.json({ success: false });
        } 
        else if (result.length > 0) {
            res.json({
                success: true,
                user: result[0]   // ✅ send full user data
            });
        } 
        else {
            res.json({ success: false });
        }
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running");
});