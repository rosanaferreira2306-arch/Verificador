function verificarIdade() {
	const inputIdade = document.getElementById('idade');
	const telaMensagem = document.getElementById('tela-mensagem');
	const idade = Number(inputIdade.value);

	if (!inputIdade.value || isNaN(idade) || idade <= 0) {
		telaMensagem.innerHTML = 'Por favor, digite uma idade válida.';
		telaMensagem.style.background = 'gray';
		telaMensagem.style.color = 'white';
		return;
	}

	if (idade >= 90) {
		telaMensagem.innerHTML = 'Idade inválida para entrada.';
		telaMensagem.style.background = 'orange';
		telaMensagem.style.color = 'black';
	} else if (idade >= 18) {
		telaMensagem.innerHTML = 'ACESSO LIBERADO! Seja bem-vindo ao evento.';
		telaMensagem.style.background = 'green';
		telaMensagem.style.color = 'white';
	} else {
		telaMensagem.innerHTML = 'ACESSO NEGADO! Exclusivo para maiores de 18.';
		telaMensagem.style.background = 'red';
		telaMensagem.style.color = 'white';
	}
}