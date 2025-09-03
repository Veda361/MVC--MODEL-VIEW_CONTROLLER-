const { readFileSync } = require('fs');
const data = JSON.parse(readFileSync('dummy.json', 'utf-8'));
const products = data.products;


exports.createProducts = (req, res)=>{
    console.log(req.body)
    products.push(req.body)
    res.status(201).json(req.body)
}

exports.getAllProducts = (req, res)=>{
    res.json(products)
}

exports.getSpecificProduct = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const product = products.find(p => p.id === id)
    res.json(product)
}
 
exports.replaceSpecificProduct = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    products.splice(productIdx,1, {...req.body,  id:id} )            
    res.status(201).json()
}

exports.updateSpecificProduct = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    products.splice(productIdx,1, {...products ,...req.body} )            
    res.status(201).json()
}

exports.deleteSpecificProduct = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const productIdx = products.findIndex(p => p.id === id)
    const product = products[productIdx]

    products.splice(productIdx, 1 )            
    res.status(201).json(product)
}