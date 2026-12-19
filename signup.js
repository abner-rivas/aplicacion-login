document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const mensaje = document.getElementById('mensaje');
  mensaje.textContent = 'Registrando usuario...';

  const nuevoUsuario = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    username: document.getElementById('username').value.trim(),
    password: document.getElementById('password').value,
    birthDate: document.getElementById('birthDate').value
  };

  try {
    const respuesta = await fetch('https://dummyjson.com/users/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoUsuario)
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const data = await respuesta.json();
    console.log('Usuario creado:', data);
    mensaje.textContent = `¡Registro exitoso! Bienvenido, ${data.firstName} (ID: ${data.id}).`;
    document.getElementById('signupForm').reset();
  } catch (error) {
    console.error('Detalle del error:', error);
    mensaje.textContent = `Hubo un problema al registrar el usuario: ${error.message}`;
  }
});
