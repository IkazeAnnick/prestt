const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');
const session = require('express-session');


const port = 3000;

dotenv.config();
const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ['POST','GET','PUT','DELETE'],
    secure: false
}));
app.use(session({
    key: 'user_id',
    secret: 'secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        sameSite: 'lax',
        maxAge: 24*60*60*1000,
        secure: false
    }
}
));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
// const ADMIN_NAME = process.env.ADMIN_NAME;
// const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

db.connect((err) => {
    if(err) {
        console.error("Error connecting to the database",err)
    } else {
        console.log("Database conencted successfully")
    }
});
app.post("/api/register", async (req,res) => {
    const { UserName,Password } = req.body;
    

    if(!UserName || !Password ) {
        return res.status(400).json({ message: "All fields are required"});
    }
    
    const hashedPassword = await bcrypt.hash(Password,10);

    const sql = "INSERT INTO users (UserName,Password) VALUES(?,?)";
    db.query(sql,[ UserName,hashedPassword ], (err,result) => {

        if(err) {
            return res.status(500).json({ message: "Server error"})
        } else {
            return res.status(201).json({ message: "User created successfully"})
        }
        
    })
});

app.post('/api/login',(req,res) => {
    const { UserName,Password } = req.body;
    if(!UserName || !Password) {
        return res.status(400).json({ message: "All fields are required"})
    }

    const sql = "SELECT * FROM users WHERE UserName = ? ";
    db.query(sql,[UserName ], async(err,result) => {
        if(err) {
            return res.status(500).json({ message:"Login failed. Server error"})
        }
        if(result.length === 0 ) {
            return res.status(401).json({ message: "Invalid username"})
        }
        const user = result[0];
        const match = await bcrypt.compare(Password,user.Password);

        if(!match) {
            return res.status(401).json({ message: "Invalid password"})
        }
        req.session.user = {
            UserID: user.UserID,
            UserName: user.UserName,
            Password: user.Password
        }
        res.status(200).json({ message: "Login succesfull"})
    });
});
app.post("/api/post" , (req,res) => {
    const { PostName } = req.body;
    if(!PostName) {
        return res.status(400).json({ message: "All fields are required"})
    };
    const sql = "INSERT INTO post(PostName) VALUES(?)";
    db.query(sql,[PostName], async(err,result) => {
        if(err) {
            return res.status(500).json({ message: "Server error"})
        } else {
            return res.status(201).json({ message: "Post created"})
        }
    })
});
app.get("/api/post", (req,res) => {
    const sql = "SELECT * FROM post";
    db.query(sql,(err,result) => {
        if(err) {
            return res.status(500).json({ message: "Failed to fetch posts"})
        } else {
            return res.status(200).json(result)
        }

    });
});
app.put("/api/post/:id", (req,res) => {
    const { id } = req.params;
    const { PostName } = req.body;
    const sql = "UPDATE post SET PostName = ? WHERE PostID = ?";
    db.query(sql,[PostName,id], (err,result) => {
        if(err) {
            return res.status(500).json({ message: "Failed to update post"})
        } else {
            return res.status(200).json({ message: "Post updated successfully"})
        }
    });
});
app.delete("/api/post/:id", (req,res) => {
    const { id } = req.params;
    const sql = "DELETE FROM post WHERE PostID = ?";
    db.query(sql,[id],(err,result) => {
        if(err) {
            return res.status(500).json({ message: "Failed to delete post"})
        } else {
            return res.status(200).json({ message: "Deleted successfully"})
        }
    });
});
app.post("/api/employee", (req,res) => {
    const { PostID, FirstName,LastName,Gender,DateOfBirth,Email,PhoneNumber,Position,HireDate,Salary,Status,Department,Address } = req.body;

    if( !PostID || !FirstName || !LastName || !Gender || !DateOfBirth || !Email || !PhoneNumber || !Position || !HireDate || !Salary || !Status || !Department || !Address) {
        return res.status(400).json({ message: "All fields are required"})
    }
    const sql = "INSERT INTO employee (PostID, FirstName,LastName,Gender,DateOfBirth,Email,PhoneNumber,Position,HireDate,Salary,Status,Department,Address) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)";
    db.query(sql, [PostID, FirstName,LastName,Gender,DateOfBirth,Email,PhoneNumber,Position,HireDate,Salary,Status,Department,Address], (err,result) => {
        if(err) {
            return res.status(500).json({ message: "Server error"})
        } else {
            return res.status(201).json({ message: "Employee created successfully",EmployeeID: result.insertId})
        }
    });
});
app.get("/api/employee", (req,res) => {
    const sql = `
    SELECT 
    employee.EmployeeID,
    employee.PostID,
    employee.FirstName,
    employee.LastName,
    employee.Gender,
    employee.DateOfBirth,
    employee.Email,
    employee.PhoneNumber,
    employee.Position,
    employee.HireDate,
    employee.Salary,
    employee.Status,
    employee.Department,
    employee.Address
    FROM employee
    JOIN post on employee.PostID = post.PostID
    ORDER BY employee.EmployeeID DESC

    `;
    db.query(sql,(err,result) => {
        if(err) {
            return res.status(500).json({ message: "Failed to fetch employees"})
        } else {
            return res.status(200).json(result)
        }
    });
});

app.put("/api/employee/:id", (req,res) => {
    const { id } = req.params;
    const { PostID, FirstName,LastName,Gender,DateOfBirth,Email,PhoneNumber,Position,HireDate,Salary,Status,Department,Address } = req.body;
    const sql = "UPDATE employee SET PostID = ?, FirstName =?, LastName =?, Gender =?, DateOfBirth =?, Email =?, PhoneNumber =?, Position =?, HireDate =?, Salary =?, Status =?, Department =?, Address =? WHERE EmployeeID = ?";
    db.query(sql,[PostID, FirstName,LastName,Gender,DateOfBirth,Email,PhoneNumber,Position,HireDate,Salary,Status,Department,Address,id], (err,result) => {
        if(err) {
            return res.status(500).json({ message: "Failed to update employee"})
        } else {
            return res.status(200).json({ message: "Employee update successfully"});
        }
    });
});
app.delete("/api/employee/:id", (req,res) => {
    const { id } = req.params
    const sql = "DELETE FROM employee WHERE EmployeeID = ?";
    db.query(sql,[id], (err,result) => {
        if(err) {
            return res.status(500).json({ message: "Error deleting employee"})
        } else {
            return res.status(200).json({ message: "Employee deleted successfully"})
        }
    });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
