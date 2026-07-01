const express = require("express");
const {protect} = require ('../middleware/authMiddleware.js')
const {admin}= require("../middleware/adminMiddleware.js")
const {getAdminStats} = require('../controller/analaticsController.js')

const router = express.Router();
 router.get('/',protect,admin ,getAdminStats)

 module.exports = router;