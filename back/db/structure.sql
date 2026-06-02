CREATE TABLE users (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    UserName VARCHAR(100),
    Password VARCHAR(255)
);
CREATE TABLE post(
    PostID INT PRIMARY KEY AUTO_INCREMENT,
    PostName VARCHAR(100)
);

CREATE TABLE employee (
    EmployeeID INT PRIMARY KEY AUTO_INCREMENT,
    PostID INT,
    FirstName VARCHAR(100),
    LastName VARCHAR(100),
    Gender ENUM("male","female"),
    DateOfBirth date,
    Email VARCHAR(100),
    PhoneNumber INT,
    Position VARCHAR(100),
    HireDate date,
    Salary INT,
    Status ENUM("part-time","full-time") DEFAULT "full-time",
    Department VARCHAR(100),
    Address VARCHAR(100),
    FOREIGN KEY (PostID) REFERENCES post(PostID) ON DELETE CASCADE ON UPDATE CASCADE
);