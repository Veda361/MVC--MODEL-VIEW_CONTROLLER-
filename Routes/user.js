const express = require('express');

const router = express.Router();
const userController = require('../controller/user')


router
    .post('/', userController.createuser)
    .get('/', userController.getAlluser)
    .get('/:id', userController.getSpecificuser)
    .put('/:id', userController.replaceSpecificuser)
    .patch('/:id', userController.updateSpecificuser)
    .delete('/:id', userController.deleteSpecificuser);    

exports.router = router;