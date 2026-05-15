let res = document.getElementById('res')
let btn_cons = document.getElementById('btn_cons')

btn_cons.addEventListener('click', (e)=>{
    e.preventDefault()
    codigo = Number(document.getElementById('codigo').value)

    fetch(`http://localhost:3000/beneficio/${codigo}`,{
        method: 'DELETE'
    })

    .then(res => res.json())
    .then(dados =>{
       res.innerHTML  += `${'Usuario Apagado'}<br>`
        
    })
    .catch((err)=>{
        console.error('erro ao apagar o usuario', err)
    })
})

