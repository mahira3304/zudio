const express =require('express')
const app = express()

app.set('view engine','ejs')
app.set('views','views')

app.use(express.urlencoded({extended:true}))
app.use('/zudioimgs',express.static('./zudioimgs'));

const nav = require('./routers/navbar')
app.use('/navbar', nav)

const collectionsPages = require('./routers/collections')
app.use('/collections', collectionsPages)

const homepage = require('./routers/home')
app.use('/', homepage)

app.use((req,res)=>{
    return res.send('page not found')
})

app.listen(3000,()=>{
    console.log('app is running')
 }) 