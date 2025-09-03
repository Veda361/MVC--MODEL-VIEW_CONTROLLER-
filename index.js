const { readFileSync } = require('fs');
const express = require('express');

const index = readFileSync('index.html', 'utf-8');
const data = JSON.parse(readFileSync('dummy.json', 'utf-8'));
const products = data.products;

const server = express();
// const morgan = require('morgan');



//custom middleware
server.use(express.json())

server.use(express.static('public'))

// server.use(morgan('default'))


//API END-POINT 

//products
//API root , BASE URL, example - google.com/api/v2/

//CRUD API's

//CREATE API
server.post('/products', (req, res) => {
    console.log(req.body)
    products.push(req.body)
    res.status(201).json(req.body)
})

//Read API - GET/ Products
server.get('/products', (req, res)=>{
    res.json(products)
})
//ALL THIS IS FOR TO GET SOECIFIC PRODUCT
server.get('/products/:id', (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const product = products.find(p => p.id === id)
    res.json(product)
})

//UPDATE PUT API 
server.put('/products/:id', (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    products.splice(productIdx,1, {...req.body,  id:id} )            
    res.status(201).json()
})

//PATCH-> also update and do not overwrite like put
server.patch('/products/:id', (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    products.splice(productIdx,1, {...products ,...req.body} )            
    res.status(201).json()
})

//DELTE API 
server.delete('/products/:id', (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    const product = products[productIdx]

    products.splice(productIdx, 1 )            
    res.status(201).json(product)
})



server.listen(8080, () => {
    console.log('server started')
});