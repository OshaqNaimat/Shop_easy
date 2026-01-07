import express from "express"
import colors from "colors"
import cors from "cors"
import stripe from "stripe"
const payment =new stripe("your secret key of stripe")
const app = express()
app.post("/checkout",async(req,res)=>{
   const {product_name,product_price,product_image} = req.body
//    stripe takes data in proper structure called lineitems
const lineItems = [
    {
        price_data:{
            currency:"USD",
            product_data:{
                name:product_name,
                images:[product_image]
            },
            unit_amount:product_price * 100
        },
        quantity:1
    }
]
const stripeSession = await payment.checkout.session.create({
    mode:"payment",
    line_items:lineItems,
    success_url:"http://localhost:5173/success",
    cancel_url:"http://localhost:5173/cancel"
})
res.send(stripeSession)
})



app.listen(5174,()=>{
    console.log("Server started on port 5174")
})