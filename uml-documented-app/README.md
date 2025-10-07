TecnoNova Servicios - UML Documented Web App
Visión General

TecnoNova Servicios es una aplicación web desarrollada en HTML5, CSS3, JavaScript y Bootstrap 5, diseñada para ofrecer una gestión integral de servicios tecnológicos.
El sistema permite la autenticación de usuarios, visualización de catálogos de servicios, reservas interactivas, comunicación con soporte técnico, y un panel de administración para gestionar clientes, servicios y reportes.

El proyecto está documentado mediante diagramas UML, los cuales ilustran su estructura y comportamiento interno, facilitando su comprensión, mantenimiento y futuras ampliaciones.

Estructura del Proyecto

El proyecto se encuentra organizado en los siguientes directorios y archivos principales:

/views/: Contiene las vistas principales del sistema.

index.html: Página principal con carrusel e introducción de la empresa.

login.html: Interfaz de inicio de sesión con acceso al registro.

userDetails.html: Panel de usuario con servicios activos, historial y opciones de sesión.

adminPanel.html: Panel de administración con tablas dinámicas, modales y configuración.

reportes.html: Vista de reportes con gráficos estadísticos generados con Chart.js.

catálogos y servicios: Secciones dedicadas a servicios web, móviles y de soporte técnico.

/data/: Contiene los archivos JSON que simulan una base de datos local.

usuarios.json: Registro de usuarios del sistema.

clientes.json: Información de clientes activos.

servicios.json: Catálogo de servicios disponibles.

/js/: Incluye los scripts de funcionalidad.

include.js: Carga dinámica del navbar y footer en todas las vistas.

Funciones adicionales para login, registro, gestión de servicios y almacenamiento local.

/css/:

style.css: Hoja de estilos principal del proyecto.

/assets/: Contiene imágenes, íconos e ilustraciones utilizadas en la interfaz.

/docs/: Carpeta con la documentación técnica del proyecto.

/uml/: Diagramas y análisis UML del sistema.

analysis.md: Análisis funcional y estructural del sistema.

diagrams/: Diagramas generados con PlantUML o Draw.io.

class-diagram.puml: Diagrama de clases que muestra las entidades principales y sus relaciones.

sequence-diagram.puml: Diagrama de secuencia del proceso de autenticación (login/registro).

use-case-diagram.puml: Diagrama de casos de uso que detalla los actores principales y sus interacciones.

project-structure.json: Documento que describe la estructura general del proyecto.

Instrucciones de Configuración

Clonar el repositorio:

git clone <repository-url>
cd tecno-nova-servicios


No se requieren dependencias adicionales.
El proyecto puede ejecutarse directamente en un navegador o mediante un servidor local.

Para ejecutar con Live Server (VS Code):

Hacer clic derecho sobre index.html → “Open with Live Server”.

Uso del Sistema

Una vez abierto el proyecto en el navegador, el usuario podrá acceder a las distintas secciones de la aplicación:

Usuarios:

Inician sesión o se registran mediante el formulario en login.html.

Una vez autenticados, acceden a su panel personal (userDetails.html), donde pueden visualizar servicios activos, revisar su historial y cerrar sesión.

Administradores:

Acceden al Panel de Administración para gestionar clientes, servicios, generar reportes y modificar configuraciones del sistema.

Reportes:

La vista reportes.html muestra estadísticas visuales, como la distribución de usuarios por rol y los servicios más adquiridos, mediante gráficos dinámicos creados con Chart.js.

Documentación UML

Para una comprensión técnica más profunda del sistema, los diagramas UML se encuentran en la carpeta docs/uml/.
Estos incluyen los siguientes elementos:

Diagrama de Casos de Uso:
Representa las interacciones entre los actores principales (usuarios, administradores) y las funcionalidades del sistema.

Diagrama de Clases:
Muestra las entidades principales, atributos y relaciones lógicas dentro del sistema.

Diagrama de Secuencia:
Detalla el flujo de interacción entre componentes durante el proceso de autenticación (login/registro).

Tecnologías Utilizadas

HTML5 / CSS3 / JavaScript (ES6)

Bootstrap 5 – Diseño responsive y estructura visual.

Chart.js – Generación de reportes gráficos.

JSON / LocalStorage – Simulación de persistencia de datos.

PlantUML / Draw.io – Creación de diagramas UML y documentación estructural.

Autoría

Proyecto: TecnoNova Servicios
Autor: Juan Sebastián Rodríguez Ramírez
Institución: Politécnico Grancolombiano
Profesor: John Olarte
Fecha: Bogotá D.C., Octubre de 2025