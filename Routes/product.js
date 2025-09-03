const express = require('express');

const router = express.Router();
const productController = require('../controller/product')


router
    .post('/', productController.createProducts)
    .get('/', productController.getAllProducts)
    .get('/:id', productController.getSpecificProduct)
    .put('/:id', productController.replaceSpecificProduct)
    .patch('/:id', productController.updateSpecificProduct)
    .delete('  /:id', productController.deleteSpecificProduct);    

exports.router = router;