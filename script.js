function cambiarMensaje() {
    const mensaje = document.getElementById('mensaje');
    if (mensaje.textContent === 'Hola Mundo 🌎') {
        mensaje.textContent = '¡Bienvenido a mi primera página en GitHub Pages! 🚀';
    } else {
        mensaje.textContent = 'Hola Mundo 🌎';
    }
}