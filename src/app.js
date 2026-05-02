
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./openapi.yaml');

const app = express();
app.use(express.json());

let recipes = [];

app.get('/recipes', (req, res) => {
  res.json({ data: recipes, meta: { total: recipes.length, page: 1, limit: recipes.length, totalPages: 1 } });
});

app.post('/recipes', (req, res) => {
  const r = { id: Date.now().toString(), ...req.body };
  recipes.push(r);
  res.status(201).json({ data: r });
});

app.get('/recipes/:id', (req, res) => {
  const r = recipes.find(x=>x.id===req.params.id);
  if(!r) return res.status(404).json({ error: { code:'NOT_FOUND', message:'Recipe not found' }});
  res.json({ data: r });
});

app.delete('/recipes/:id', (req, res) => {
  recipes = recipes.filter(x=>x.id!==req.params.id);
  res.status(204).send();
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(3000, ()=>console.log('Server running on port 3000'));
