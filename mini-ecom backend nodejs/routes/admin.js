import express from 'express'

import { deletpdt } from "../controllers/product/deletepdt.js"
import { insertproduct } from "../controllers/product/insertPrdt.js"
import { updatepdt } from "../controllers/product/update.js"
import { createCategory } from '../controllers/categories/categories.js'
import { getcategories } from '../controllers/categories/usercategory.js'
import { addcart } from '../controllers/cart/cartpost.js'
import {auth} from "../controllers/authMiddleWare/auth.js"

const adminRouter = express.Router()

adminRouter.post("/insetPdt",insertproduct)

adminRouter.put("/updatepdt/:id",updatepdt)

adminRouter.delete("/deletpdt/:id",deletpdt)

adminRouter.get("/categries",createCategory)

adminRouter.get("/usercategories",getcategories)

adminRouter.get("/admincategory",createCategory)

adminRouter.post("/cart",auth,addcart)

export default adminRouter;;