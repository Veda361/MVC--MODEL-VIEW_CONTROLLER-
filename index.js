const express = require('express');
const server = express();
const morgan = require('morgan');

const productRouter = require('./Routes/product')
const userRouter = require('./Routes/product')

//custom middleware[PARSER
server.use(express.json())
server.use(morgan('default'))
server.use(express.static('public'))
server.use('/products', productRouter.router)
server.use('/user', userRouter.router)

//MODEL VIEW CONTROLLER - (MVC)

// productRouter
//     .post('/products', productController.createProducts)
//     .get('/products', productController.getAllProducts)
//     .get('/products/:id', productController.getSpecificProduct)
//     .put('/products/:id', productController.replaceSpecificProduct)
//     .patch('/products/:id', productController.updateSpecificProduct)
//     .delete('/products/:id', productController.deleteSpecificProduct);    


// server
//     .post('/products', productController.createProducts)
//     .get('/products', productController.getAllProducts)
//     .get('/products/:id', productController.getSpecificProduct)
//     .put('/products/:id', productController.replaceSpecificProduct)
//     .patch('/products/:id', productController.updateSpecificProduct)
//     .delete('/products/:id', productController.deleteSpecificProduct);                    


// server.post('/products', productController.createProducts)
// server.get('/products', productController.getAllProducts);
// server.get('/products/:id', productController.getSpecificProduct) 
// server.put('/products/:id', productController.replaceSpecificProduct)
// server.patch('/products/:id', productController.updateSpecificProduct)
// server.delete('/products/:id', productController.deleteSpecificProduct)


server.listen(8080, () => {
    console.log('server started')
});