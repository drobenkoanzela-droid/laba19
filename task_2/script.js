const products = [];

const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const overlay = document.getElementById('overlay');
const productForm = document.getElementById('productForm');

// Відкрити модальне вікно
openModalBtn.addEventListener('click', function () {
    overlay.classList.add('active');
});

// Закрити по кнопці [x]
closeModalBtn.addEventListener('click', function () {
    closeModal();
});

// Закрити по кліку на оверлеї
overlay.addEventListener('click', function (e) {
    if (e.target === overlay) {
        closeModal();
    }
});

function closeModal() {
    overlay.classList.remove('active');
    productForm.reset();
    clearErrors();
}

// ===== ВАЛІДАЦІЯ =====

function clearErrors() {
    const errorSpans = document.querySelectorAll('.form__error');
    errorSpans.forEach(function (span) {
        span.textContent = '';
    });

    const inputs = document.querySelectorAll('.input--error');
    inputs.forEach(function (input) {
        input.classList.remove('input--error');
    });
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + 'Error');
    if (field) field.classList.add('input--error');
    if (errorSpan) errorSpan.textContent = message;
}

function validateForm() {
    clearErrors();

    let isValid = true;

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const price = document.getElementById('price').value;
    const discount = document.getElementById('discount').value;
    const category = document.getElementById('category').value;
    const thumbnail = document.getElementById('thumbnail').value.trim();

    if (title === '') {
        showError('title', 'Поле "Title" є обов\'язковим');
        isValid = false;
    }

    if (description === '') {
        showError('description', 'Поле "Description" є обов\'язковим');
        isValid = false;
    }

    if (price === '') {
        showError('price', 'Поле "Price" є обов\'язковим');
        isValid = false;
    } else if (Number(price) < 0) {
        showError('price', 'Ціна не може бути від\'ємною');
        isValid = false;
    }

    if (discount === '') {
        showError('discount', 'Поле "Discount" є обов\'язковим');
        isValid = false;
    } else if (Number(discount) < 0) {
        showError('discount', 'Знижка не може бути від\'ємною');
        isValid = false;
    }

    if (category === '') {
        showError('category', 'Оберіть категорію');
        isValid = false;
    }

    if (thumbnail === '') {
        showError('thumbnail', 'Поле "Link to picture" є обов\'язковим');
        isValid = false;
    }

    return isValid;
}

// ===== САБМІТ ФОРМИ =====

productForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const stock = document.getElementById('stock').value;
    const brand = document.getElementById('brand').value.trim();

    const newProduct = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        price: Number(document.getElementById('price').value),
        discount: Number(document.getElementById('discount').value),
        stock: stock !== '' ? Number(stock) : 0,
        brand: brand,
        category: document.getElementById('category').value,
        thumbnail: document.getElementById('thumbnail').value.trim()
    };

    products.push(newProduct);

    console.log('Масив продуктів:');
    console.log(products);

    closeModal();
});
