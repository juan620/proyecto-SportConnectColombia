// Espera a que todo el contenido del DOM esté cargado antes de ejecutar el script
document.addEventListener("DOMContentLoaded", function() {

  // Definimos la ruta del logo y de las vistas según la ubicación actual del archivo
  let logoPath = "";
  if (window.location.pathname.includes("/views/")) {
    logoPath = "../assets/img/logo.png";
    viewsPath ="./";
  } else {
    logoPath = "assets/img/logo.png";
    viewsPath ="views/";
  }
  
  // ======================
  // Generar Navbar dinámico
  // ======================
  const navbarDiv = document.querySelector("[data-include='navbar']");
  if (navbarDiv) {
    // Se inserta HTML del navbar con enlaces, logo y botones
    navbarDiv.innerHTML = `
<nav class="navbar navbar-expand-lg navbar-light bg-light px-3">
  <div class="container-fluid">
    <!-- Logo + nombre de la empresa -->
    <a class="navbar-brand" href="../index.html">
      <img src="${logoPath}" width="30" height="30" class="d-inline-block align-top" alt="">
      TecnoNova Servicios
    </a>

    <!-- Botón hamburguesa (visible en dispositivos pequeños) -->
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" 
      aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Menú de navegación -->
    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
      <ul class="navbar-nav me-3">
        <li class="nav-item">
          <a class="nav-link" href="${viewsPath}servicios.html">Servicios Web</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="${viewsPath}serviciosMoviles.html">Redes / Moviles</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="${viewsPath}soporte.html">Soporte IT</a>
        </li>
      </ul>

      <!-- Botones de acceso rápido -->
      <div class="d-flex gap-2">
        <a href="${viewsPath}adminPanel.html" class="btn btn-danger">Admin Panel</a>
        <a href="${viewsPath}login.html" class="btn btn-primary">Login</a>
      </div>
    </div>
  </div>
</nav>
`;
  }

  // ======================
  // Generar Footer dinámico
  // ======================
  const footerDiv = document.querySelector("[data-include='footer']");
  if (footerDiv) {
    // Se inserta HTML del footer con información de contacto y redes sociales
    footerDiv.innerHTML = `
      <footer class="bg-dark text-light pt-5 pb-3">
        <div class="container">
          <div class="row g-4">
            
            <!-- Información de la empresa -->
            <div class="col-md-4">
              <div class="d-flex align-items-center mb-3">
                <img src="${logoPath}" alt="TecnoNova Servicios" width="40" height="40" class="me-2">
                <span class="fs-5 fw-bold">TecnoNova Servicios</span>
              </div>
              <p class="text-white-50">
                Empresa líder en servicios tecnológicos que ofrece soluciones innovadoras para empresas de todo el mundo.
              </p>
            </div>

            <!-- Datos de contacto -->
            <div class="col-md-4">
              <h5 class="mb-3 text-white">Contact Information</h5>
              <ul class="list-unstyled text-white">
                <li class="mb-2"><i class="bi bi-envelope text-primary me-2"></i> contact@tecnonova.com</li>
                <li class="mb-2"><i class="bi bi-telephone text-primary me-2"></i> +1 (555) 123-4567</li>
                <li><i class="bi bi-geo-alt text-primary me-2"></i> 123 Tech Street, Silicon Valley, CA 94105</li>
              </ul>
            </div>

            <!-- Redes sociales -->
            <div class="col-md-4">
              <h5 class="mb-3 text-white">Follow Us</h5>
              <div class="d-flex gap-3">
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle"><i class="bi bi-facebook"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle"><i class="bi bi-twitter"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle"><i class="bi bi-linkedin"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle"><i class="bi bi-github"></i></a>
              </div>
            </div>
          </div>

          <!-- Derechos de autor -->
          <div class="border-top border-secondary mt-4 pt-3 text-center">
            <p class="text-white-50">
              © 2025 TecnoNova Servicios. All rights reserved. | 
              <a href="#" class="text-decoration-none text-white-50">Privacy Policy</a> | 
              <a href="#" class="text-decoration-none text-white-50">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>
      
      <!-- Script de Bootstrap -->
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    `;
  }

});
