 import express from 'express'
 import isAuth from '../middlewares/isAuth.js'
import { getCurrUser } from '../controllers/user.controller.js'
 
 const userRouter = express.Router()

 userRouter.get("/current-user",isAuth ,getCurrUser )
 
 export default userRouter