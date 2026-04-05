//1.import express
const express=require('express')
//4.import controllers
const userController=require('../controllers/userController')
//2.define route
const route=express.Router()
//4.define endpoints
route.get('/users',userController.getUsers)
route.post('/users',userController.addUsers)
route.put('/users/:id',userController.updateUser)
route.delete('/users/:id',userController.deleteeUser)
//3.export route
module.exports=route