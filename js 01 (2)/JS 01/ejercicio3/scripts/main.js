/**
 * Ejercicio 3: Mini Sistema de Personas con LocalStorage
 */

const personForm = document.getElementById('personForm');
const personList = document.getElementById('personList');
const hasChildrenSelect = document.getElementById('hasChildren');
const childrenCountContainer = document.getElementById('childrenCountContainer');
const feedback = document.getElementById('feedback');
const clearStorageBtn = document.getElementById('clearStorage');

// Aislamiento: Usar una clave específica para este ejercicio en LocalStorage
const STORAGE_KEY = 'exercise_3_people';

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', loadPeople);

// Mostrar/Ocultar campo de hijos
hasChildrenSelect.addEventListener('change', (e) => {
    childrenCountContainer.style.display = e.target.value === 'si' ? 'block' : 'none';
});

// Manejar formulario
personForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(personForm);
    const personData = Object.fromEntries(formData.entries());

    const maxDate = new Date('2026-05-04');
    const inputDate = new Date(personData.fechaNacimiento);

    // Validación de fecha de nacimiento (máximo 4/5/2026)
    if (inputDate > maxDate) {
        showFeedback(`No se permite registrar fechas posteriores al 04/05/2026`, 'error');
        return;
    }

    // Validación exhaustiva
    const errors = validateForm(personData);
    
    if (errors.length > 0) {
        showFeedback(`Error: ${errors[0]}`, 'error');
        return;
    }

    // Validación de duplicados (DNI) en LocalStorage
    const people = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const exists = people.some(p => p.documento === personData.documento);
    if (exists) {
        showFeedback('Este número de documento ya está registrado.', 'error');
        return;
    }

    saveToLocalStorage(personData);
    
    showFeedback('¡Registro guardado con éxito!', 'success');
    personForm.reset();
    childrenCountContainer.style.display = 'none';
    loadPeople();
});

clearStorageBtn.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que quieres borrar todos los registros?')) {
        localStorage.removeItem(STORAGE_KEY);
        loadPeople();
        showFeedback('Registros eliminados', 'success');
    }
});

function validateForm(data) {
    const errors = [];
    const birthDate = new Date(data.fechaNacimiento);
    const today = new Date();
    
    // Cálculo de edad real basado en fecha de nacimiento
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
    }

    const inputAge = parseInt(data.edad);

    if (!data.nombre.trim()) errors.push('El nombre es obligatorio');
    if (!data.apellido.trim()) errors.push('El apellido es obligatorio');
    
    // Validación lógica: Edad ingresada vs Fecha de nacimiento
    if (isNaN(inputAge) || inputAge < 0 || inputAge > 120) {
        errors.push('La edad debe estar entre 0 y 120 años');
    } else if (inputAge !== calculatedAge) {
        errors.push(`La edad (${inputAge}) no coincide con la fecha de nacimiento (sería ${calculatedAge})`);
    }

    if (!data.fechaNacimiento) errors.push('Fecha de nacimiento obligatoria');
    if (!data.email.includes('@')) errors.push('Email inválido');
    if (!data.documento.trim()) errors.push('Documento obligatorio');
    
    if (data.tieneHijos === 'si') {
        const numHijos = parseInt(data.cantidadHijos);
        if (isNaN(numHijos) || numHijos <= 0 || numHijos > 20) {
            errors.push('Indica una cantidad de hijos válida (1-20)');
        }
        // Validación lógica: ¿Edad suficiente para tener esa cantidad de hijos?
        if (inputAge < 12) {
            errors.push('Edad insuficiente para registrar hijos.');
        }
    }

    return errors;
}

function saveToLocalStorage(person) {
    let people = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    people.push(person);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
}

function loadPeople() {
    const people = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    personList.innerHTML = '';

    if (people.length === 0) {
        personList.innerHTML = `
            <div class="col-12 text-center text-muted py-5">
                <p>No hay personas registradas.</p>
            </div>
        `;
        return;
    }

    people.forEach((p, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-12 animate__animated animate__fadeInUp';
        col.innerHTML = `
            <div class="person-item shadow-sm border-0 d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center">
                    <div class="rounded-circle ${p.sexo === 'Masculino' ? 'bg-primary' : 'bg-danger'} text-white d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px; opacity: 0.8;">
                        ${p.nombre.charAt(0)}${p.apellido.charAt(0)}
                    </div>
                    <div>
                        <h6 class="mb-0 fw-bold">${p.nombre} ${p.apellido}</h6>
                        <small class="text-muted d-block">${p.email}</small>
                        <span class="person-card-badge bg-light text-dark border mt-1 d-inline-block">${p.nacionalidad}</span>
                    </div>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-primary">${p.edad} años</div>
                    <small class="text-muted d-block">${p.estadoCivil}</small>
                    ${p.tieneHijos === 'si' ? `<span class="badge bg-info-subtle text-info border border-info-subtle rounded-pill mt-1">${p.cantidadHijos} hijos</span>` : '<span class="badge bg-secondary-subtle text-secondary border border-secondary-subtle rounded-pill mt-1">Sin hijos</span>'}
                </div>
            </div>
        `;
        personList.appendChild(col);
    });
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback-message ${type}`;
    feedback.style.display = 'block';
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 3000);
}
