document.getElementById('calcular').addEventListener('click', function () {
    const raio = Number(document.getElementById('raio').value);
    const resultado = document.getElementById('resultado');
    if (raio < 0 || document.getElementById('raio').value === '') {
        resultado.textContent = 'Informe um raio válido.';
        return;
    }
    const area = Math.PI * raio ** 2;
    resultado.textContent = `Área: ${area.toFixed(2)}`;
});
