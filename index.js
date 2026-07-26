
//express meaning import 
//won created api server
const express = require('express');
const app = express();
const cors = require('cors');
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


//middleware
app.use(cors());
app.use(express.json());

//r ekta route create korsi  r ekhane users er array data ke call kore console kora hoyese
app.get('/users',(req,res)=>{
    res.send(users);
})


app.get('/products',(req,res)=>{
    res.send('products are jumping up and up');
})


app.post('/users', (req,res)=>{
    console.log('data in the request',req.body);
    const newUser = req.body;
    newUser.id = users.length+1;
    users.push(newUser);
    res.send({success:true, data:newUser, message: 'post method is working'});
})



app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
})
