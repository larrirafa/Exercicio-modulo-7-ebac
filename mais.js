function validacao(campoA, campoB) {
    if (campoA < campoB){
        console.log('O campo B e maior que o campo A')
    } else{
        console.log('O campo A e maior ou igual ao campo B')
    }
}


const mensagemSucesso = 'O campo B e maior que o campo A'
const mensagemSucesso2 = 'O campo A e maior ou igual  ao campo B'
const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');



const meuFormulario = document.getElementById('formulario')
meuFormulario.addEventListener('submit', function(e){
    e.preventDefault();

    const valorA = Number(campoA.value);
    const valorB = Number(campoB.value);

    validacao(valorA, valorB)

    if (valorA < valorB){
        const resultadoMensagem = document.querySelector('.resultado')
        resultadoMensagem.innerHTML = mensagemSucesso;
        resultadoMensagem.style.display = 'block';
}else{
    const resultadoMensagem = document.querySelector('.resultado')
    resultadoMensagem.innerHTML = mensagemSucesso2;
    resultadoMensagem.style.display = 'block';
}

})




