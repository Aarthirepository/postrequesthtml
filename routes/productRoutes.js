const express = require('express')

const router = express.Router()
const path = require('path')

const {getProductPage1,postProduct} = require('../controller/productController')

router.get( '/', getProductPage1)
router.post('/', postProduct)

module.exports = router