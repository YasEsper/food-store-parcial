Food Store – Primer Parcial Programación III

Descripción

Este proyecto fue desarrollado para el Primer Parcial de Programación III utilizando:

* HTML5
* CSS3
* JavaScript
* TypeScript
* Vite
* LocalStorage

El objetivo principal fue extender los trabajos prácticos anteriores para construir una aplicación frontend dinámica e interactiva basada en un sistema de catálogo y carrito de compras llamado Food Store.

---

Funcionalidades Implementadas

Catálogo de Productos

* Visualización dinámica de productos.
* Renderizado utilizando TypeScript y manipulación del DOM.
* Imágenes, precios y categorías.

Búsqueda de Productos

* Búsqueda dinámica por nombre.
* Filtrado en tiempo real utilizando eventos y arrays.

Filtrado por Categorías

* Menú lateral de categorías.
* Filtrado dinámico del catálogo.
* Posibilidad de volver a visualizar todos los productos.

Carrito de Compras

* Agregar productos al carrito.
* Persistencia utilizando localStorage.
* Visualización de:

  * nombre,
  * precio,
  * cantidad,
  * subtotal,
  * total general.

Diseño Responsive

* Uso de Flexbox y Grid.
* Diseño moderno y consistente.
* Estilos reutilizables para catálogo, carrito y autenticación.

---

Funcionalidades Extra

Además de los requerimientos obligatorios del parcial, se agregaron funcionalidades adicionales para ampliar el proyecto y mejorar la experiencia general de la aplicación:

* Sistema de login y registro.
* Protección básica de rutas.
* Roles de usuario (admin/client).
* Panel de administrador.
* Navegación diferenciada según rol.

Estas funcionalidades no eran obligatorias para la evaluación actual, pero fueron incorporadas como una ampliación del proyecto para continuar desarrollando nuevas características frontend.

Importante:
La autenticación implementada es únicamente frontend y utiliza localStorage, por lo tanto no representa un sistema seguro para producción.

---

Instalación y Uso

Instalar dependencias

```bash
pnpm install
```

Ejecutar proyecto

```bash
pnpm dev
```

La aplicación se ejecutará en:

```bash
http://localhost:5173
```

---

Estructura del Proyecto

```text
src/
 ├── data/
 ├── pages/
 │   ├── auth/
 │   ├── admin/
 │   ├── client/
 │   └── store/
 ├── types/
 └── utils/
```

---

Autor

Esper, Amira Yasmin
