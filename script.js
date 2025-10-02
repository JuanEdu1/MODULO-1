// script.js

document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Validación simple del formulario
    let nombre = document.getElementById('nombre').value;
    let correo = document.getElementById('correo').value;
    if (!nombre || !correo) {
        alert("Por favor, completa todos los campos.");
    } else {
        alert("Reserva realizada con éxito.");
    }
});

// Gráfico de disponibilidad de habitaciones
let ctx = document.getElementById('habitacionesDisponibles').getContext('2d');
let chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Habitación Simple', 'Habitación Doble', 'Suite'],
        datasets: [{
            label: 'Disponibilidad',
            data: [10, 5, 2], // Simulación de habitaciones disponibles
            backgroundColor: ['#3498db', '#2ecc71', '#e74c3c'],
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
