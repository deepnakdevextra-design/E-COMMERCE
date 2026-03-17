import express, { Router } from 'express';
import { register } from '../controllers/register.js';
import { login } from '../controllers/login.js';
import { getUserByEmail } from '../controllers/user/getUser.js';
import { insertproduct } from '../controllers/product/insertPrdt.js';
import getid from '../controllers/product/getid.js'
import getpdt from '../controllers/product/getid.js';
import pdtget from '../controllers/product/get.js';


const router = express.Router();

router.post("/register", register)

router.post("/login",login)

router.get("/getuser",getUserByEmail)

router.post("/insetPdt",insertproduct)

router.get("/pdtget/:id",getpdt)

router.get("/getpdt",pdtget)

export default router;