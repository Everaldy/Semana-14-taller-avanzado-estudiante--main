import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap';
import Chart from 'chart.js/auto';
import './styles.css';

const form = document.querySelector('#registrationForm');
const formMessage = document.querySelector('#formMessage');
const evaluateButton = document.querySelector('#btnEvaluar');
const acceptTerms = document.querySelector('#acceptTerms');

const chartElement = document.querySelector('#participationChart');

// Grafica de participacion por taller usando Chart.js
new Chart(chartElement, {
  type: 'bar',
  data: {
    labels: ['Agricultura', 'Tecnologia', 'Emprendimiento'],
    datasets: [
      {
        label: 'Participantes estimados',
        data: [28, 34, 22],
        borderWidth: 1
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  }
});

// Frente 4: funcion definida antes de usarla para evitar error de consola
evaluateButton.addEventListener('click', mostrarDiagnosticoRapido);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  const name = data.studentName?.trim();
  const email = data.studentEmail?.trim();
  const workshop = data.workshop;
  const phone = data.phone?.trim();
  const accepted = acceptTerms.checked;

  // Frente 4: mensajes de error especificos por campo
  if (!name) {
    showMessage('El nombre completo es obligatorio.', 'error');
    return;
  }

  if (!email) {
    showMessage('El correo electronico es obligatorio.', 'error');
    return;
  }

  if (!workshop) {
    showMessage('Debes seleccionar un taller de interes.', 'error');
    return;
  }

  if (!phone) {
    showMessage('El telefono de contacto es obligatorio.', 'error');
    return;
  }

  // Frente 4: validacion estricta de telefono (exactamente 10 digitos)
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone)) {
    showMessage('El telefono debe tener exactamente 10 digitos numericos, sin espacios ni guiones.', 'error');
    return;
  }

  // Frente 4: validacion del checkbox de autorizacion
  if (!accepted) {
    showMessage('Debes aceptar el uso de tus datos para continuar con el registro.', 'error');
    return;
  }

  showMessage(`Registro recibido para ${name}. Taller seleccionado: ${workshop}.`, 'success');
  form.reset();
  formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function showMessage(message, type) {
  const classes = {
    success: 'message-success',
    error: 'message-error',
    info: 'message-info'
  };
  formMessage.className = `mt-3 ${classes[type] ?? 'message-info'}`;
  formMessage.textContent = message;
}

// Frente 4: funcion que muestra diagnostico rapido sin generar error de consola
function mostrarDiagnosticoRapido() {
  showMessage(
    'Diagnostico rapido: revisa accesibilidad, mensajes del formulario y rendimiento visual antes de entregar.',
    'info'
  );
}
