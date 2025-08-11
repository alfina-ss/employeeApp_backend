const express = require('express')
require('dotenv').config()
const app = express()
const port = process.env.port

const connectDB = require('./connection')
connectDB()
app.use(express.json())


const path = require('path');
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));

app.use(express.static('style'));
console.log("Views directory:", app.get('views'));

const navbar = [{ link: '/basic', name: 'home' },
{ link: '/basic/form', name: 'addEmployee' }
];

const basicroutes = require('./routes/basicRoutes')(navbar);
app.use('/basic', basicroutes);

app.get('/', (req, res) => {
  res.redirect('/basic');
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`)
});