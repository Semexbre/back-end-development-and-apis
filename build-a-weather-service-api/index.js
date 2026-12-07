import express from 'express';
const app = express();
const PORT = 3000;
const router = express.Router();
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import weatherRouter from './weather.js';

app.use(express.static(path.join(__dirname, "public")));

app.use('/api/weather',weatherRouter);

app.get('/api/info', (req, res) => {
    res.json({
        name: "weather api",
        endpoints: [
            "/api/weather",
            "/api/weather/:city"
        ]
    });
});


app.get('/', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/status', (req, res) => {
    res.status(200).json({
        status :"resource created"
    });
})

app.get('/docs', (req, res) =>{
    res.redirect('/api/info');
});


app.get('/api/greet/:name',(req, res) => {
    const name = req.params.name;
    res.json({name : name});

})

app.route('/api/data')
  .get((req, res) => {
    res.status(200).json({ route: "route used" });

  })
  .post((req, res) => {
     res.status(201).json({ message: "data created" });
});





app.listen(PORT);