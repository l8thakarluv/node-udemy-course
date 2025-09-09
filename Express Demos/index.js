const http = require('http');
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const expressHbs = require('express-handlebars');
// Udemy - Node js course
const PORT = 3001;

const app = express();

// Here, we're telling express to compile dynamic templates with pug engine & where to look for views

app.set('view engine', 'ejs');

// Here, handlebars is not a built in keyword, so we've used following
// app.engine('hbs', expressHbs({layoutsDir: 'views/layouts/', defaultLayout: 'main-layout', extname: 'hbs'})); // registering handlebar with name "hbs" name
// app.set('view engine', 'hbs');

// Here, pug is built in keyword , which you can implement by below line
// app.set('view engine', 'pug'); // app.set() allows us to set any values globally in our app
app.set('views', 'views'); // views & view engine is the keyword you can find in express document under api reference

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

app.use(bodyParser.urlencoded());
// Serving static files
app.use(express.static(path.join(__dirname, 'public'))); // allowing public folder to be accessible as static file source

// use allows us to add a new middleware function
app.use('/', (req, res, next) => {
    console.log('In first middleware');
    next(); // will move to second middleware, if not written, requset will stuck and UI will stuck without 
            // any further process and with just loading
});

app.use('/admin', adminRoutes.routes);
app.use(shopRoutes);

app.use((req, res, next) => {
    // res.sendFile(path.join(__dirname, 'views', '404.html'));
    // res.status(404).send('<h1>Page not found</h1>');
    res.status(404).render('404', {pageTitle: 'Page not found'});
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));