const express = require('express');
const router = express.Router();
const path = require('path');
const rootDir = require('../utils/path');
const adminData = require('./admin');

// Sending normal response
// router.get('/', (req, res, next) => {
//     res.send('<h1>Hello from express js</h1>');
// });

// Sending file as a response
router.get('/', (req, res, next) => {
    console.log('products dataaaaaaaaaaaaa', adminData.products);
    // res.sendFile(path.join(rootDir, 'views', 'shop.html'));

    // For pug template engine
    const products = adminData.products;
    res.render('shop', {
        prodDetails: products, 
        pageTitle: 'Shop', 
        path: "/", 
        hasProducts: products.length > 0, 
        activeShop: true,
        productCSS: true
    });
});

module.exports = router;