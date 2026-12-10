require('dotenv').config()


const express = require('express');
const path = require('path');
const app = express()
const PORT = process.env.PORT || 3000;


app.use(express.json())

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toString()}`)
  next();
});

app.use((req, res, next) => {
  console.log("Hello from the second middleware!")
  next();
});

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.send('Welcome to User API!')
})

app.post('/register', (req, res) => {
  const { name, email } = req.body

  if (!name || !email) {
    return res.status(400).json({ error: 'Missing fields' })
  }

  console.log({ name, email })
  res.status(201).json({ message: `Registered: ${name} (${email})` })
})

app.get('/user/:id', (req, res) => {
  res.json({ id: req.params.id, name: 'Sample User' })
})

app.post('/echo', (req, res) => {
  console.log(req.body)
  res.json({echoed: req.body})
})

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`API live on port ${PORT}`)
})