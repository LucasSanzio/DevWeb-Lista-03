document.getElementById('calcular').addEventListener('click', function () {
    const capital = Number(document.getElementById('capital').value);
    const taxa = Number(document.getElementById('taxa').value) / 100;
    const tempo = Number(document.getElementById('tempo').value);
    const resultado = document.getElementById('resultado');
    if (capital < 0 || taxa < 0 || tempo < 0 || document.getElementById('capital').value === '' || document.getElementById('taxa').value === '' || document.getElementById('tempo').value === '') {
        resultado.textContent = 'Preencha todos os campos com valores válidos.';
        return;
    }
    const montante = capital * (1 + taxa) ** tempo;
    resultado.textContent = `Montante: R$ ${montante.toFixed(2)}`;
});
