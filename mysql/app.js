import mysql from 'mysql2/promise';

//1: connect to the server

const db = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"maulik#@?!3753xm",
    database:"mysql_db"
});
console.log("MYSQL connect is success !");

//2: create a database
//  await db.execute(`create database mysql_db`);
//  console.log( await db.execute("show databases"));
 
//3: then we to create a table

// await db.execute(`create table user(id int auto_increment primary key, username varchar(50) not null , email varchar(50) not null unique);`);
// console.log("table created");

//4: is perform crud operation


//! INSERT (THIS WAY IS NOT RECOMMENDED!!!)
// await db.execute(
//     `insert into user (username , email) values("maulik", "maulik37@gmail.com")`
// )
// console.log(`data is insert in user table`);

// USING THE PREPARED STATMENT (BEST FOR THE PRATICES !!!??)


// await db.execute(
//     `insert into user (username , email) values(? , ?)`
// ,["khushi", "khushi@gmail.com"])
// console.log(`data is insert in user table`);



// !!!! THIS WAY TO THE INSERT MULTIPLE INSERT DATA

// const values = [
//     ["hardik" , "hardik32@gmail.com"],
//     ["mohit", "mohit34@gmail.com"],
//     ["hitanshu", "hiti56@gmail.com"],
//     ["mansi", "mansi67@gmail.com"],
//     ["divya", "divya90@gmail.com"]
// ]

// await db.query("insert into user(username , email) values ? ", [values])
// console.log("data insert success!!");



// READ

// const [row] = await db.execute(`select * from user`);
// console.log(row);

// IMPORTANT :- when i used execute method always return array first [row, field ] so u can specific output u can destructure the const variable;


// !!! UPDATE !!!!

// try {

//     db.execute("update user set username = ? where email = ?", ["panda", "khushi@gmail.com"]);
//     console.log("Data update success !!!");
    
    
// } catch (error) {
//     console.error(error);
// }
  

// !!!!  DELETE !!!! //

// try {
//     db.execute("delete from user where username = ? ", ["divya"]);
//     console.log("information delete success!!!!");
    
    
// } catch (error) {
//     console.error(error);
    
// }

const [row] = await db.execute(`select * from user`);
console.log(row);