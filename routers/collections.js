const express =require('express')
const router = express.Router()


router
    .get('/women',(req,res)=>{
        res.render('women')
    })
    .get('/men',(req,res)=>{
        res.render('men')
    })
    .get('/ethnic',(req,res)=>{
        res.render('ethnic')
    })
    .get('/footwear',(req,res)=>{
        res.render('footwear')
    })


module.exports = router