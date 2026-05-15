let res = document.getElementById('res')
let btn_cad = document.getElementById('btn_cad')

btn_cad.addEventListener('click', (e)=>{
    e.preventDefault()

    const nome = document.getElementById('nome').value
    const cargo = document.getElementById('cargo').value
    const salario = Number(document.getElementById('salario').value)
    const horas = Number(document.getElementById('horas').value)
    const categoria = document.getElementById('categoria').value

    valores = {
        nome_do_colaborador: nome,
        cargo: cargo, 
        salario_base: salario,
        horas_mes_HO: horas, 
        categoria_aux: categoria
    }
    
    fetch('http://localhost:3000/beneficio',{
        method: 'POST',
        headers: { 'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })

    .then(res => res.json())
    .then(dados =>{
        res.innerHTML = ``
        res.innerHTML = `${dados.message}`
        // document.('form').reset()
    })
    .catch((err)=>{
        console.error('erro ao cadastrar o usuario', err)
    })
})