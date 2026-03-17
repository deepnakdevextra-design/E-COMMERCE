import express from "express"
import connect from './dbconnect.js';
import UserRouter from "./routes/user.js";
import adminRouter from './routes/admin.js'

const app = express();

app.use(express.json())

const port =3000;

connect()
app.get("/",(req,res)=>{
    res.send("Server created")
})

app.use('/user', UserRouter)
app.use('/admin',adminRouter)

app.listen(port,()=>{
console.log(`server started at http://localhost:${port}`);

})