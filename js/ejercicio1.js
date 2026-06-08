document.getElementById('fecha').addEventListener('change', function () {
    const hoy = new Date();
    const nacimiento = new Date(this.value);
    const edad = hoy.getFullYear() - nacimiento.getFullYear();
    document.getElementById('edad').value = edad;
});

// Mostrar valor del rango de humor
document.getElementById('humor').addEventListener('input', function () {
    document.getElementById('valorHumor').textContent = this.value + '/10';
});

// Mostrar color elegido
document.getElementById('color').addEventListener('input', function () {
    document.getElementById('nombreColor').textContent = this.value;
    document.getElementById('nombreColor').style.color = this.value;
});

// Botón guardar
document.getElementById('btnGuardar').addEventListener('click', function () {
    alert('¡Perfil guardado correctamente!');
});