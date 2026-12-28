document.addEventListener('DOMContentLoaded', () => {
    const selectUFs = document.querySelector('.uf-dos-estados');
    
    const arrayUfs = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO" ];

    for (let opt of arrayUfs) {
        let option = document.createElement('option');
        option.value = opt;
        option.innerText = opt;

        selectUFs.appendChild(option);
    }

});