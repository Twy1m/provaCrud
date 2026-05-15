let res = document.getElementById('res')
let btn_list = document.getElementById('btn_list')

btn_list.addEventListener('click', (e)=>{
    e.preventDefault()

    fetch('http://localhost:3000/beneficios')

    .then(res => res.json())
    .then(dados =>{
        console.log(dados)
        // console.log(dados.)
        res.innerHTML = ``
        res.innerHTML += `${dados.codigo}<br>`
        res.innerHTML += `${dados.nome_do_colaborador}<br>`
        res.innerHTML += `${dados.cargo}<br>`
        res.innerHTML += `${dados.salario_base}<br>`
        res.innerHTML += `${dados.horas_mes_HO}<br>`
        res.innerHTML += `${dados.categoria_aux}<br>`
        res.innerHTML += `${dados.beneficio}<br>`
        
    })
    .catch((err)=>{
        console.error('erro ao listar os usuarios', err)
    })
})