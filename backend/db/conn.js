const Sequelize = require('sequelize')

const db = new Sequelize('db_beneficio', 'root', 'senai', {
    hostname: 'localhost', 
    dialect: 'mysql',
    port: 3306
})

// db.authenticate()
// .then(()=>{
//     console.log('conexão com o db realizada')
// })
// .catch((err)=>{
//     console.error('erro ao conectar com o banco de dados', err)
// })

module.exports = db