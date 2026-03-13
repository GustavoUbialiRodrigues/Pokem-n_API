let fotoNormal = ""
let fotoShiny = ""
let exibindoShiny = false

async function buscarPokemon() {
    const input = document.getElementById('pokeinput')
    const nomePokemon = input.value.toLowerCase()
    const card = document.getElementById('cardPoke')
    const btnTrocar = document.getElementById('btnTrocar')

    if (!nomePokemon) return alert('Digite um nome!')

    try{
        const url = `https://pokeapi.co/api/v2/pokemon/${nomePokemon}`
        const response = await fetch(url)

        if (!response.ok) throw new Error('Pokémon não encontrado')

        const data = await response.json()

        //guardar as fotos na variáveis globais
        fotoNormal = data.sprites.front_default
        fotoShiny = data.sprites.front_shiny
        exibindoShiny = false

        btnTrocar.style.display = 'inline-block'
        btnTrocar.innerText = "ver Shiny"

        //Montando o HTML dentro do card com os dados da API
        card.style.display = 'block'
        card.innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img id="pokeImg" src="${data.sprites.front_default}" alt="${data.name}">
        <p class="tipo">Tipo:${data.types.map(t=> t.type.name).join(', ')}</p>
        <p class="tipo">Peso: ${data.weight / 10} Kg</p>
        <p class= "tipo">Altura: ${data.height / 10} m</p>
        `;
    }
catch (error){
    alert(error.message)
    card.style.display = 'none'
    }
}

//botão de troca Shiny
function trocarVersao(){
    const imgElement = document.getElementById('pokeImg')
    const btn = document.getElementById('btnTrocar')

    if (exibindoShiny){
        imgElement.src = fotoNormal
        btn.innerText = "ver Shiny"
    }
    else{
        imgElement.src = fotoShiny
        btn.innerText = "ver Normal"
    }
    exibindoShiny = !exibindoShiny
}
