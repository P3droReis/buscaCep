const inputCep = document.querySelector('.cep');
const areaResultadoEndereco = document.querySelector('.area-resultado-endereco');


function limpaValor(valor) {
    return valor.replace(/\D/g, '');
}

function criarResultHthml(logradouro, bairro, localidade, uf, regiao) {
    let html = `
    <h3>Endereço:</h3>
    <p>${logradouro}, <br>Bairro: ${bairro}, <br>Cidade: ${localidade} - ${uf}</p>
    `;

    return html;
}

inputCep.addEventListener('input', async () => {
   let cep = limpaValor(inputCep.value);

    if(cep.length === 8) {
        const dados = await buscaEndereco(cep);

        if(dados.erro) {
            areaResultadoEndereco.innerHTML = '<h3>Endereço não encontrado!</h3>'
            return;
        }
        
        const logradouro = dados.logradouro;
        const bairro = dados.bairro;
        const localidade = dados.localidade;
        const uf = dados.uf;

        const html = criarResultHthml(logradouro,bairro, localidade, uf);

        areaResultadoEndereco.innerHTML = html;
    } else {
        areaResultadoEndereco.innerHTML = '';
    }

    inputCep.value = cep;

})


async function buscaEndereco(cep) {

    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

    const dados = await response.json();

    return dados;

}