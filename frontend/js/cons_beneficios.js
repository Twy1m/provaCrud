let res = document.getElementById('res')
let btn_cons = document.getElementById('btn_cons')

btn_cons.addEventListener('click', (e)=>{
    e.preventDefault()
    codigo = Number(document.getElementById('codigo').value)

    fetch(`http://localhost:3000/beneficio/:${codigo}`)

    .then(res => res.json())
    .then(dados =>{
        console.log(dados)
       res.innerHTML  += `${dados.codigo}<br>`
        res.innerHTML += `${dados.nome_do_colaborador}<br>`
        res.innerHTML += `${dados.cargo}<br>`
        res.innerHTML += `${dados.salario_base}<br>`
        res.innerHTML += `${dados.horas_mes_HO}<br>`
        res.innerHTML += `${dados.categoria_aux}<br>`
        res.innerHTML += `${dados.beneficio}<br>`
    })
    .catch((err)=>{
        console.error('erro ao consultar os usuarios', err)
    })
})

