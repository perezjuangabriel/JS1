

const userForm = document.getElementById('userForm');
const userList = document.getElementById('userList');
const feedback = document.getElementById('feedback');
const userCountBadge = document.getElementById('userCount');


let songs = [];


document.getElementById('phone').addEventListener('blur', (e) => {
    let val = e.target.value.replace(/\D/g, ''); // Solo números
    if (val.length > 0) {
        if (val.length <= 2) {
            e.target.value = `0:${val.padStart(2, '0')}`;
        } else if (val.length <= 4) {
            let seconds = val.slice(-2);
            let minutes = val.slice(0, -2);
            e.target.value = `${minutes}:${seconds}`;
        } else {
            let seconds = val.slice(-2);
            let minutes = val.slice(-4, -2);
            let hours = val.slice(0, -4);
            e.target.value = `${hours}:${minutes}:${seconds}`;
        }
    }
});

userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    
    const songName = document.getElementById('username').value;
    const artistName = document.getElementById('email').value;

    
    const genreValue = document.querySelector('#age').value;
    const durationValue = document.querySelector('#phone').value;

    
    const formData = new FormData(userForm);
    const yearValue = parseInt(formData.get('country'));
    const albumCover = formData.get('albumCover') || 'https://via.placeholder.com/150?text=No+Cover';

    const maxDate = new Date('2026-05-04');
    const inputDate = new Date(`${yearValue}-01-01`); 

    
    const currentYear = new Date().getFullYear();
    if (yearValue < 1900) {
        showFeedback(`Año inválido. Debe ser posterior a 1900.`, 'error');
        return;
    }
    if (yearValue > 2026 || (yearValue === 2026 && inputDate > maxDate)) {
        showFeedback(`No se permite registrar años posteriores al 04/05/2026`, 'error');
        return;
    }

    
    if (!durationValue || durationValue === '0:00' || durationValue === '0:00:00') {
        showFeedback('La duración debe ser mayor a 0.', 'error');
        return;
    }

    const songData = { 
        title: songName, 
        artist: artistName,
        genre: genreValue,
        duration: durationValue,
        year: yearValue,
        cover: albumCover
    };

    if (!songData.title || !songData.artist || !songData.genre || !songData.duration || !songData.year) {
        showFeedback('Por favor, completa todos los campos obligatorios.', 'error');
        return;
    }

    const exists = songs.some(s => s.title.toLowerCase() === songData.title.toLowerCase() && s.artist.toLowerCase() === songData.artist.toLowerCase());
    if (exists) {
        showFeedback('Esta canción ya está en tu playlist.', 'error');
        return;
    }

    addSong(songData);
    showFeedback('¡Canción agregada con éxito!', 'success');
    userForm.reset();
});

function addSong(song) {
    songs.push(song);
    
    if (songs.length === 1) {
        userList.innerHTML = '';
    }

    const songElement = document.createElement('div');
    songElement.className = 'user-item fade-in';
    songElement.innerHTML = `
        <div class="d-flex justify-content-between align-items-center w-100">
            <div class="d-flex align-items-center">
                <img src="${song.cover}" class="rounded-4 me-3 shadow" style="width: 70px; height: 70px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/70?text=Song'">
                <div class="item-info">
                    <h4 class="mb-1">${song.title}</h4>
                    <p>${song.artist} • ${song.genre}</p>
                    <div class="mt-2">
                        <span class="badge bg-white bg-opacity-10 text-white border-0 me-2">${song.year}</span>
                        <span class="badge bg-info bg-opacity-20 text-info border-0">${song.duration}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    userList.appendChild(songElement);
    userCountBadge.textContent = songs.length;
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback-message ${type}`;
    feedback.style.display = 'block';
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 3000);
}
