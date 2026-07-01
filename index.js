 const express = require("express");
 const cors = require("cors");
 const dotenv = require("dotenv");
 const connectDB = require("./config/db.js");
 const errorHandler = require("./middleware/errorMiddleware");

 dotenv.config();
 connectDB();

 const app = express();

 app.use(cors());
 app.use(express.json())
 app.use(express.urlencoded({extended:true}))

app.get("/", (req, res) => {
     res.send("SchopNest Backend is working properly!....");
 });

 app.use('api/user',require('./routes/userRoutes'))
 app.use('/api/products', require ('./routes/productRoutes'));
 app.use('api/payment',require('./routes/paymentRoutes'))
 app.use('/api/orders', require ('./routes/orderRoutes'));
 app.use('api/analytics',require('./routes/analyticsRoutes'))
 app.use(errorHandler);



 const PORT = process.env.PORT || 5000;

 app.listen(PORT, () => {
     console.log(`Server is running on port ${PORT}`);
});
