document.getElementById('calcular').addEventListener('click', function () {
    const raio = Number(document.getElementById('raio').value);
    const resultado = document.getElementById('resultado');
    if (raio < 0 || document.getElementById('raio').value === '') {
        resultado.textContent = 'Informe um raio válido.';
        return;
    }
    const volume = (4 / 3) * Math.PI * raio ** 3;
    resultado.textContent = `Volume: ${volume.toFixed(2)}`;
});
