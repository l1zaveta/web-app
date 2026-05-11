const express = require('express');
const app = express();

const LOGIN = 'l1zavetkns';


function getCurrentDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);
    return day + month + year;
}


function isValidDate(dateStr) {
    const datePattern = /^\d{6}$/;
    if (!datePattern.test(dateStr)) return false;
    
    const day = parseInt(dateStr.substring(0, 2));
    const month = parseInt(dateStr.substring(2, 4));
    const year = parseInt('20' + dateStr.substring(4, 6));
    
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && date.getMonth() === month - 1;
}


app.get('/', (req, res) => {
    res.type('text/plain').send('Server is running');
});


app.get('/:date', (req, res, next) => {
    const dateParam = req.params.date;
    
    if (!isValidDate(dateParam)) {
        return next();
    }
    
    const today = getCurrentDate();
    
    if (dateParam === today) {
        res.type('text/plain').send(LOGIN);
    } else {
        res.type('text/plain').send('Date is not today');
    }
});


app.get('/add/:x1/:x2', (req, res) => {
    const sum = parseFloat(req.params.x1) + parseFloat(req.params.x2);
    res.type('text/plain').send(sum.toString());
});


app.get('/mpy/:y1/:y2', (req, res) => {
    const product = parseFloat(req.params.y1) * parseFloat(req.params.y2);
    res.type('text/plain').send(product.toString());
});


app.use((req, res) => {
    res.status(404).send('Not Found');
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
    const today = getCurrentDate();
    console.log(`Server running on port ${PORT}`);
    console.log(`Today is: ${today}`);
    console.log(`Test: http://localhost:${PORT}/${today}`);
});