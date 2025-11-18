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
 <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3">
    <div class="container-fluid">

      <!-- Logo + nombre -->
      <a class="navbar-brand d-flex align-items-center gap-2" href="../index.html">
        <img src="${logoPath}" width="32" height="32" alt="Logo" class="rounded">
        <span class="fw-semibold">SportConnect Colombia</span>
      </a>

      <!-- Botón hamburguesa -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
              data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" 
              aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menú -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <!-- Links principales -->
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link px-3" href="${viewsPath}servicios.html">Hombre</a>
          </li>
          <li class="nav-item">
            <a class="nav-link px-3" href="${viewsPath}serviciosMujer.html">Mujer</a>
          </li>
          <li class="nav-item">
            <a class="nav-link px-3" href="${viewsPath}accesorios.html">Accesorios</a>
          </li>
          <li class="nav-item">
            <a class="nav-link px-3" href="${viewsPath}soporte.html">Soporte</a>
          </li>
        </ul>

        <!-- Separador visible en pantallas grandes -->
        <span class="d-none d-lg-block mx-3 text-secondary">|</span>

        <!-- Botones responsivos -->
        <div class="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
          <a href="${viewsPath}adminPanel.html" class="btn btn-outline-dark btn-sm px-3">
            Admin Panel
          </a>
          <a href="${viewsPath}login.html" class="btn btn-dark btn-sm px-3">
            Login
          </a>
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
                <img src="${logoPath}" alt="SportConnect Colombia" width="40" height="40" class="me-2">
                <span class="fs-5 fw-bold">SportConnect Colombia</span>
              </div>
              <p class="text-white-50">
                Líderes en productos en diferenetes deportes en Colombia
              </p>
            </div>

            <!-- Datos de contacto -->
            <div class="col-md-4">
              <h5 class="mb-3 text-white">Contact Information</h5>
              <ul class="list-unstyled text-white">
                <li class="mb-2"><i class="bi bi-envelope text-primary me-2"></i> contact@sportconnect.com</li>
                <li class="mb-2"><i class="bi bi-telephone text-primary me-2"></i> +57 (555) 123-4567</li>
                <li><i class="bi bi-geo-alt text-primary me-2"></i> 123 Bogota, Colombia</li>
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
              © 2025 SportConnect Colombia. Todos los derechos reservados. | 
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
