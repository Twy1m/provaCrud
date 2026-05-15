const { where } = require('sequelize')
const Beneficio = require('../models/Beneficio')

const cadastrar = async (req, res) =>{
    let valores = req.body
    console.log(valores)

    let valor = 0
    
    if(valores.categoria_aux === 'estagio'){
        valor = (valores.horas_mes_HO * 12.50) + (0.07 * valores.salario_base)
    }else if(valores.categoria_aux === 'pleno'){
        valor = (valores.horas_mes_HO * 20) + (0.11 * valores.salario_base)
    }else if(valores.categoria_aux === 'senior'){
        valor = (valores.horas_mes_HO * 27) + (0.17 * valores.salario_base)
    }

    let valores2 = {
        codigo: valores.codigo,
        nome_do_colaborador: valores.nome_do_colaborador,
        cargo: valores.cargo,
        salario_base: valores.salario_base,
        horas_mes_HO: valores.horas_mes_HO,
        categoria_aux: valores.categoria_aux,
        beneficio: valor
    }
    
    console.log(valores2)
    try{
        await Beneficio.create(valores2)
        res.status(201).json({  message: 'beneficio cadastrado com sucesso'})
    }catch(err){
        res.status(500).json({  message: 'erro ao cadastrar beneficio'})
        console.error('erro ao cadastrar', err)
    }
}

const listar = async (req, res)=>{
    try{
        const beneficios = await Beneficio.findAll()
        res.status(200).json(beneficios)
    }catch(err){
        res.status(500).json({  message: 'erro ao listar beneficios'})
        console.error('erro ao listar', err)
    }
}

const consultar = async (req, res) =>{
    const id = req.params.id
    try{
        const dado = Beneficio.findOne({where:  {codigo: id}})
        if(!dado){  
            res.status(404).json({message: 'beneficio não encontrado'}) 
        }else{
            res.status(200).json(dado) 
        }
    }catch(err){
        res.status(500).json({  message: 'erro ao consultar beneficios'})
        console.error('erro ao consultar', err)
    }
}

const apagar = async (req, res) =>{
    const id = req.params.id
    try{
        const dado = Beneficio.findOne({where:  {codigo:id}})
        if(!dado){  
            res.status(404).json({message: 'beneficio não encontrado'}) 
        }else{
            await Beneficio.destroy({where: {codigo:id}})
            res.status(200).json('usuario apagado') 
        }
    }catch(err){
        res.status(500).json({  message: 'erro ao apagar beneficios'})
        console.error('erro ao apagar', err)
    }
}

module.exports = {cadastrar, listar, consultar, apagar}
