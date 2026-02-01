// 1. Botón de Alerta Personalizada
document.getElementById('btnAlerta').addEventListener('click', function() {
    alert('¡Hola! Esta es una interacción dinámica creada con JavaScript.');
});

// 2. Validación del Formulario
const form = document.getElementById('contactForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la página se recargue
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    if (nombre === "" || email === "" || mensaje === "") {
        feedback.innerHTML = `<div class="alert alert-danger">Por favor, completa todos los campos obligatorios.</div>`;
    } else if (!email.includes("@")) {
        feedback.innerHTML = `<div class="alert alert-warning">Ingresa un correo electrónico válido.</div>`;
    } else {
        feedback.innerHTML = `<div class="alert alert-success">¡Gracias, ${nombre}! Tu mensaje ha sido enviado con éxito.</div>`;
        form.reset(); // Limpia el formulario
    }
});