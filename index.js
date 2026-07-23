
//express meaning import 
//won created api server
const express = require('express');
const app = express();
const port = process.env.PORT || 8000;
app.get('/',(req,res)=>{
    res.send('Hello from users World !');
})


//
const users = [
    {id:1, name: 'jhon Doe',email:'jhon@example.com'},
    {id:2, name: 'jane Doe',email:'jane@example.com'},
    {id:3, name: 'jim Doe',email:'jim@example.com'},
];

//r ekta route create korsi  r ekhane users er array data ke call kore console kora hoyese
app.get('/users',(req,res)=>{
    res.send(users);
})


app.get('/products',(req,res)=>{
    res.send('products are jumping up and up');
})



app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
})
