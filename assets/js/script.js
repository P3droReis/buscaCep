const form = document.querySelector('form');
const areaResultado = document.querySelector('.area-resultado');
const statusBusca = document.querySelector('.status-busca')
const selectUFs = document.querySelector('.uf-dos-estados');
const inputCidade = document.querySelector('.cidade');
const inputLogradouro = document.querySelector('.logradouro');


function criarElemento(tag) {
    return document.createElement(tag);
}

form.addEventListener('reset', () => {
    areaResultado.innerHTML = '';
    statusBusca.innerHTML = '';
})

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    areaResultado.innerHTML = '';

    const uf = selectUFs.value;
    const cidade = inputCidade.value;
    const logradouro = inputLogradouro.value;

    try {
        const dados = await buscaCep(uf, cidade, logradouro);

        if(dados.length === 0) {
            throw new Error('Busca invalida!')
        }
        
        statusBusca.innerText = 'Ceps Encontrados'

        console.log(dados);
        console.log(dados[0].cep)
        
        const arrayTh = ['Logradouro','Bairro',  'Cep', 'Cidade', 'UF'];

        const table = criarElemento('table');
        const thead = criarElemento('thead');

        for (let nomeColuna of arrayTh) {
            const th = criarElemento('th');
            th.innerHTML = nomeColuna;

            thead.appendChild(th);
        }
        table.appendChild(thead);
        
        for (let endereco of dados) {
            const tr = criarElemento('tr');
            
            const arrayDados = [endereco.logradouro, endereco.bairro, endereco.cep, endereco.localidade, endereco.uf]

            for (let dado of arrayDados) {
                const td = criarElemento('td');
                td.innerHTML = dado;
                tr.appendChild(td);
            }   

            table.appendChild(tr);
        }

        areaResultado.appendChild(table)


    } catch(e) {
        statusBusca.innerText = 'Nenhum cep encontrado!'
        console.error(e);
    }

})


async function buscaCep(uf, cidade, logradouro) {
    statusBusca.innerText = 'Buscando...'

    const response = await fetch(`https://viacep.com.br/ws/${uf}/${cidade}/${logradouro}/json/`)
    

    if(!response.ok) {
        throw new Error('Error ao acessar API!');
    }

    const dados = await response.json();

    return dados;

}