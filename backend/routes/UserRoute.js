const express= require('express')
const router= express.Router()
const UserController= require('../controllers/UserController')

const {jwtAuthmiddleware}= require('../Authorization/JwtAuth')

router.post('/signup',UserController.signup)
router.post('/login',UserController.login)
router.put('/profile',jwtAuthmiddleware,UserController.updateprofile)


module.exports=router