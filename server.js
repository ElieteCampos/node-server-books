const express = require('express');  
const cors = require('cors');
const nedb = require('@seald-io/nedb');
const bodyParser = require('body-parser');
const port = 3000;
const db = new nedb({ filename: './books.db', autoload: true });


const app = express();

// Permite ler dados de formulários tradicionais
app.use(bodyParser.urlencoded({ extended: false }));
// Permite ler dados no formato JSON (essencial para o Insomnia)
app.use(express.json());

app.use(cors());



app.get('/books', (req, res) => {
  db.find({}, (err, books) =>{
    res.json(books);
  });

}); 
 

app.post('/books', (req, res) => {
  db.insert({
    name: req.body.name,
    author: req.body.author
  }, (err, doc) => {
    // Se der erro no banco, avisa na resposta em vez de ficar vazio
    if (err) {
    console.error("Erro detalhado do NeDB:", err);
    return res.status(500).json({ error: err.message || err });
    }
      res.json(doc);
    });
});

app.delete('/books/:id', (req, res) => {
  db.remove({
    _id: req.params.id
  }, (err) => {
    // Se der erro no banco, avisa na resposta em vez de ficar vazio   
      res.json({ success: true });
    });
});

app.listen(3000, () => {
  console.log(`servdor deu certo na  http://localhost:${port}`);
});