/**
 * Ejercicio 2: Gestión de Productos con Métodos de Array e Imágenes
 */

let products = []; // Array en memoria, aislado de otros ejercicios
const productForm = document.getElementById('productForm');
const productTableBody = document.getElementById('productTableBody');
const productCountBadge = document.getElementById('productCount');
const emptyMessage = document.getElementById('emptyMessage');
const feedback = document.getElementById('feedback');

const detailsCard = document.getElementById('productDetailsCard');
const detailImg = document.getElementById('detailImg');
const detailTitle = document.getElementById('detailTitle');
const detailCategory = document.getElementById('detailCategory');
const detailBrand = document.getElementById('detailBrand');
const detailPrice = document.getElementById('detailPrice');
const detailStock = document.getElementById('detailStock');
const detailDate = document.getElementById('detailDate');
const detailDesc = document.getElementById('detailDesc');

productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(productForm);
    const dateValue = formData.get('fecha');
    
    const maxDate = new Date('2026-05-04');
    const inputDate = new Date(dateValue);

    const precio = parseFloat(formData.get('precio'));
    const stock = parseInt(formData.get('stock'));

    // Validación de fecha (máximo 4/5/2026)
    if (inputDate > maxDate) {
        showFeedback(`No se permite registrar fechas posteriores al 04/05/2026`, 'error');
        return;
    }

    // Validaciones lógicas de negocio
    if (precio <= 0) {
        showFeedback('El precio debe ser un valor positivo.', 'error');
        return;
    }

    if (stock < 0) {
        showFeedback('El stock no puede ser negativo.', 'error');
        return;
    }

    const newProduct = {
        nombre: formData.get('nombre'),
        imagen: formData.get('imagen'),
        categoria: formData.get('categoria'),
        marca: formData.get('marca'),
        precio: precio,
        stock: stock,
        fecha: dateValue,
        descripcion: formData.get('descripcion'),
        id: Date.now()
    };

    // 1. Uso de .includes() para validación de duplicados
    const productNames = products.map(p => p.nombre.toLowerCase());
    if (productNames.includes(newProduct.nombre.toLowerCase())) {
        showFeedback('Este producto ya está en el inventario.', 'error');
        return;
    }

    // 2. Uso de .push() para agregar el elemento al array
    products.push(newProduct);

    updateUI();
    showFeedback(`Producto registrado con éxito (.push)`, 'success');
    productForm.reset();
});

function updateUI() {
    productTableBody.innerHTML = '';
    
    // 3. Uso de .slice() para mostrar solo los últimos 8 elementos (según requerimiento)
    const displayItems = products.slice(-8);
    
    if (displayItems.length > 0) {
        emptyMessage.style.display = 'none';
        displayItems.forEach(product => {
            // Verificamos si la categoría es considerada "Premium" usando .includes()
            const premiumCategories = ['Tecnología', 'Deporte'];
            const isPremium = premiumCategories.includes(product.categoria);

            const row = document.createElement('tr');
            row.className = 'fade-in';
            row.innerHTML = `
                <td class="ps-4">
                    <div class="d-flex align-items-center">
                        <img src="${product.imagen}" class="product-img-thumb me-3 shadow-sm" alt="${product.nombre}" onerror="this.src='https://via.placeholder.com/60?text=Error'" style="width: 50px; height: 50px; object-fit: cover; border-radius: 12px;">
                        <div class="item-info">
                            <h4 class="mb-0" style="font-size: 1rem;">${product.nombre}</h4>
                            <small class="text-muted">${product.marca}</small>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge ${isPremium ? 'bg-warning text-dark' : 'bg-light text-primary'} border">
                        ${isPremium ? '⭐ ' : ''}${product.categoria}
                    </span>
                </td>
                <td class="fw-bold text-white">$${product.precio.toFixed(2)}</td>
                <td>
                    <span class="badge ${product.stock > 0 ? 'bg-success bg-opacity-20 text-success' : 'bg-danger bg-opacity-20 text-danger'} rounded-pill">
                        ${product.stock > 0 ? `${product.stock} unidades` : 'Sin stock'}
                    </span>
                </td>
                <td class="pe-4 text-end">
                    <button class="btn btn-sm btn-outline-info rounded-circle" onclick="viewDetails(${product.id})">
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </button>
                </td>
            `;
            productTableBody.appendChild(row);
        });
    } else {
        emptyMessage.style.display = 'block';
        detailsCard.classList.add('d-none');
    }

    productCountBadge.textContent = products.length;
}

function viewDetails(id) {
    const p = products.find(prod => prod.id === id);
    detailImg.src = p.imagen;
    detailTitle.textContent = p.nombre;
    detailCategory.textContent = p.categoria;
    detailBrand.textContent = p.marca;
    detailPrice.textContent = `$${p.precio.toFixed(2)}`;
    detailStock.textContent = `${p.stock} unidades`;
    detailDate.textContent = p.fecha;
    detailDesc.textContent = p.descripcion;
    detailsCard.classList.remove('d-none');
    detailsCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeDetails() {
    detailsCard.classList.add('d-none');
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback-message ${type}`;
    feedback.style.display = 'block';
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 3000);
}
