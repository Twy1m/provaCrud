const express = require('express')
const app = express()
const cors = require('cors')

const beneficioController = require('./controller/beneficio.controller')
const conn = require('./db/conn')
const hostname = 'localhost'
const PORT = 3000

//MIDDLEWARE
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

//ROTAS
app.post('/beneficio', beneficioController.cadastrar)
app.get('/beneficios', beneficioController.listar)
app.get('/beneficio/:id', beneficioController.consultar)
app.delete('/beneficio/:id', beneficioController.apagar)

app.get('/', (req, res)=>{
    console.log('servidor rodando')
})
//SERVIDOR

conn.sync()
.then(()=>{
    app.listen(PORT,hostname, ()=>{
        console.log(`servidor rodando em http://${hostname}:${PORT}`)
    })
}).catch((err)=>{
    console.error('erro ao conectar com o db', err)
})