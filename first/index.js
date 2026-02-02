require ('dotenv').config()
const express = require('express')
const app = express()
const port =4000

app.get('/', (req,res)=>{
    res.send('hyy harish')

})

app.get('/youtube',(req,res)=>{
    res.send('www.youtube.com')
})

app.get('/google',(req,res)=>{
    res.send('www.google.com')
})

app.get('/wordpress',(req,res)=>{
    res.send('www.wordpress.com')
})

app.listen(process.env.port,()=>{
    console.log('example app listing on port ${port}')
})