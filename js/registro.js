document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const contrasena = document.getElementById('contrasena').value.trim();

    if (!nombre || !correo || !contrasena) {
        showModal('Por favor, complete todos los campos.');
        return;
    }

    // --- Simulación de Registro Local (sin backend) ---

    // 1. Obtener los usuarios existentes de localStorage o inicializar un array vacío
    let usuarios = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];

    // 2. Verificar si el correo ya está registrado
    const correoExistente = usuarios.some(user => user.correo === correo);

    if (correoExistente) {
        showModal(`El correo **${correo}** ya se encuentra registrado.`);
        return;
    }

    // 3. Crear el nuevo objeto de usuario
    const nuevoUsuario = {
        nombre: nombre,
        correo: correo,
        // En una app real NO guardarías la contraseña en texto plano,
        // pero para la simulación local la guardamos.
        contrasena: contrasena 
    };

    // 4. Agregar el nuevo usuario a la lista
    usuarios.push(nuevoUsuario);

    // 5. Guardar la lista actualizada en localStorage
    localStorage.setItem('usuariosRegistrados', JSON.stringify(usuarios));

    // 6. Mostrar mensaje de éxito
    showModal(`<strong>¡Registro exitoso!</strong><br>Bienvenido/a: ${nombre}<br>Su cuenta ha sido creada.`);
    
    // Opcional: Limpiar los campos después del registro exitoso
    document.getElementById('registerForm').reset();
    
    // 7. Redirigir después de 2 segundos a la página de login
    setTimeout(() => {
        // Asegúrate de que tengas un archivo llamado 'login.html' para que esto funcione
        window.location.href = 'login.html'; 
    }, 2000);
});

// Función para mostrar el modal
function showModal(message) {
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modalMessage');
    modalMessage.innerHTML = message;
    modal.classList.remove('hidden');
}

// Evento para cerrar el modal
document.getElementById('closeModal').addEventListener('click', function () {
    document.getElementById('modal').classList.add('hidden');
});


// Evento para los botones de navegación

// Botón "Cancelar" redirige a inicio.html
document.getElementById('cancelBtn').addEventListener('click', function () {
    // Asegúrate de que tengas un archivo llamado 'inicio.html'
    window.location.href = 'inicio.html';
});

// Botón "Inicio de sesión" redirige a login.html
document.getElementById('loginBtn').addEventListener('click', function () {
    // Asegúrate de que tengas un archivo llamado 'login.html'
    window.location.href = 'login.html';
});