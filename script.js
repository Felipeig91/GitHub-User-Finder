/* ========================================
   BUSCADOR DE USUARIOS DE GITHUB
   Obtiene información de perfil de usuarios mediante la API de GitHub
   ======================================== */

// Agregamos un escuchador de evento al botón "Buscar"
// Cuando el usuario hace click en el botón, se ejecuta la función
document.getElementById('btnBuscar').addEventListener('click', function() {
    // Obtiene el valor ingresado en el campo de entrada (nombre de usuario)
    const user = document.getElementById('username').value;
    
    // Obtiene referencias a los elementos que vamos a mostrar/ocultar
    const card = document.getElementById('perfil-card');        // Tarjeta de perfil
    const errorMsg = document.getElementById('error-msg');      // Mensaje de error

    // Si el campo está vacío, no hace nada
    if (!user) return;

    // ========== LLAMADA AJAX CON FETCH ==========
    // Fetch realiza una solicitud HTTP GET a la API de GitHub
    // Obtiene los datos públicos del usuario especificado
    fetch(`https://api.github.com/users/${user}`)
        
        // PRIMER .then(): Verifica si la respuesta fue exitosa
        .then(response => {
            // Si el código de estado no es OK (200-299), lanza un error
            // Esto ocurre cuando el usuario no existe (404)
            if (!response.ok) throw new Error();
            
            // Convierte la respuesta JSON a un objeto JavaScript
            return response.json();
        })
        
        // SEGUNDO .then(): Procesa los datos obtenidos exitosamente
        .then(data => {
            // Llena cada elemento de la tarjeta con los datos del usuario
            
            // Establece la imagen de perfil del usuario
            document.getElementById('avatar').src = data.avatar_url;
            
            // Muestra el nombre completo, o el nombre de usuario si no existe
            document.getElementById('nombre').textContent = data.name || data.login;
            
            // Muestra la biografía del usuario, o un mensaje por defecto si no existe
            document.getElementById('bio').textContent = data.bio || "Sin biografía disponible.";
            
            // Muestra el número de seguidores del usuario
            document.getElementById('seguidores').textContent = `Seguidores: ${data.followers}`;
            
            // Muestra el número de repositorios públicos
            document.getElementById('repos').textContent = `Repos: ${data.public_repos}`;
            
            // Establece el enlace al perfil de GitHub del usuario
            document.getElementById('perfil-url').href = data.html_url;

            // MOSTRAR/OCULTAR ELEMENTOS
            // Muestra la tarjeta de perfil
            card.style.display = 'block';
            
            // Oculta el mensaje de error
            errorMsg.classList.add('d-none');
        })
        
        // .catch(): Se ejecuta si hay un error en la solicitud
        // Por ejemplo: usuario no encontrado, sin conexión, etc.
        .catch(() => {
            // Oculta la tarjeta de perfil
            card.style.display = 'none';
            
            // Muestra el mensaje de error
            errorMsg.classList.remove('d-none');
        });
});