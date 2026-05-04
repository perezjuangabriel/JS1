const express = require('express');
const path = require('path');
const app = express();
const PORT = 3001;

app.use('/styles', express.static(path.join(__dirname, 'styles')));
app.use('/scripts', express.static(path.join(__dirname, 'scripts')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Ejercicio 1 ejecutándose en http://localhost:${PORT}`);
});
