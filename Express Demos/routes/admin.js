const express = require('express');
const router = express.Router();
const path = require('path');
const rootDir = require('../utils/path');

const products = [];

router.get('/add-product', (req, res, next) => {
    console.log('inside get add product');
    
    // res.send('<form action="/admin/product" method="POST"><input type="text" name="product" /><button type="submit">Add product</button></form>');
    // res.sendFile(path.join(__dirname, '..', 'views', 'add-product.html'));
    // res.sendFile(path.join(rootDir, 'views', 'add-product.html'));
    res.render('add-product', { pageTitle: 'Add Product', path: '/admin/add-product', activeAddProduct: true, formCSS: true, productCSS: true, activeAddProduct: true });
});

router.post('/add-product', (req, res, next) => {
    console.log('req body---', req.body);
    products.push({ title: req.body.title });
    res.redirect('/');
});

exports.routes = router;
exports.products = products;