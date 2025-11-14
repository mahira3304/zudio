const express =require('express')
const router = express.Router()


router
    .get('/zudionearyou',(req,res)=>{
        res.render('zudionearyou')
    })
    .get('/zworld',(req,res)=>{
        res.render('zworld')
    })
    .get('/zstories',(req,res)=>{
        res.render('zstories')
    })
    .get('/giftcard',(req,res)=>{
        res.render('giftcard')
    })


module.exports = router