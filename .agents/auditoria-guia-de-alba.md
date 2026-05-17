# Auditoría de Experiencia de Usuario (UX) - La Guía de Alba

Este documento detalla los hallazgos de la auditoría de interfaz y experiencia de usuario realizada el 2026-05-09, así como el seguimiento de las correcciones aplicadas.

---

## 🎯 OBJETIVOS DE LA AUDITORÍA
1. Identificar fallos técnicos (enlaces rotos, imágenes que no cargan).
2. Evaluar la coherencia visual (colores, botones, espaciados).
3. Mejorar la usabilidad en dispositivos móviles (PWA).
4. Verificar la calidad del contenido y las traducciones.

---

## 🔍 HALLAZGOS Y PROPUESTAS DE MEJORA

### Mejora UX 1 — Hero del Home "mudo" y sin profundidad
**¿Qué es?**
La imagen superior del Home (vista aérea de la villa) es bonita pero no comunica nada. No hay un título que dé la bienvenida ni un subtítulo que explique dónde está el usuario. Además, el cambio entre el Hero y el contenido inferior es muy brusco.

**Propuesta:**
Añadir una capa de **glassmorphism** sobre la imagen con:
- Título: "La Villa de Alba"
- Subtítulo: "Tu guía digital exclusiva"
- Un degradado suave en la parte inferior para fundirse con el fondo beige de la app.

**Impacto:** Alto. Es la primera impresión del usuario.

---

### Mejora UX 2 — La Galería de imágenes es estática
**¿Qué es?**
En la sección de detalles (Detail.js), si hay varias imágenes, aparecen una debajo de otra o en un grid simple. No se pueden deslizar (swipe) como en una galería moderna de Instagram o Airbnb.

**Propuesta:**
Implementar un carrusel táctil simple que permita al usuario deslizar lateralmente para ver las fotos, con indicadores de puntos (dots) en la parte inferior.

**Impacto:** Alto. Mejora mucho la visualización de la casa.

---

### Mejora UX 3 — Falta de "Quick Actions" en el Home
**¿Qué es?**
Para llegar al WiFi o al Chat, el usuario tiene que buscar en el menú o hacer scroll. Son las dos cosas que más se piden al llegar.

**Propuesta:**
Añadir dos botones flotantes o destacados al inicio:
- 📶 **Conectar al WIFI** (abre el modal directamente)
- 💬 **Hablar con Alba** (abre el chat)

**Impacto:** Medio. Mejora la eficiencia del usuario.

---

### Mejora UX 4 — Las categorías de Turismo son difíciles de explorar
**¿Qué es?**
Actualmente, el usuario tiene que entrar en cada categoría para saber qué hay. 

**Propuesta:**
Añadir "Badges" o etiquetas visuales en el listado de Turismo:
- ⭐ **Top** en "Miradores"
- 📍 **Imprescindible** en "Restaurantes y Bares"

**Impacto:** Bajo-medio. Mejora la exploración del contenido turístico.

---

### Mejora UX 5 — Los ítems de la Guía no muestran el dato clave directamente
**¿Qué es?**
En la lista de la Guía, el usuario tiene que hacer clic para ver la contraseña del WiFi o la hora del check-out.

**Propuesta:**
Añadir una línea de "preview" en la lista:
- WIFI -> `Red: LaVilladeAlba`
- CHECK-IN -> `Desde las 16:00h`

**Impacto:** Medio. Ahorra clics innecesarios.

---

### Mejora UX 6 — Coherencia en botones de navegación
**¿Qué es?**
El botón de volver en Exterior Gourmet es diferente al del resto de la app (gris en lugar de verde).

**Propuesta:**
Unificar todos los botones de "Volver" al estilo de la marca: círculo verde con flecha blanca.

**Impacto:** Bajo. Mejora la profesionalidad percibida.

---

### Mejora UX 7 — Gestos naturales en modales
**¿Qué es?**
Los modales tienen una barra superior decorativa que sugiere que se pueden cerrar arrastrando hacia abajo, pero no funciona.

**Propuesta:**
Implementar el gesto "swipe-to-dismiss" en todos los modales.

**Impacto:** Medio. Sensación de app nativa.

---

### Mejora UX 8 — Saludo contextual dinámico
**¿Qué es?**
La app se siente estática al entrar.

**Propuesta:**
Mostrar un saludo basado en la hora: "Buenos días", "Buenas tardes" o "Buenas noches" con un icono acorde (Sol/Luna).

**Impacto:** Bajo. Aporta calidez y personalización.

---

## 📊 PUNTUACIÓN GLOBAL

| Categoría | Antes | Después | Justificación |
|---|---|---|---|
| **Diseño Visual** | 8.5/10 | **9/10** | Mejorado con saludo contextual y pulido de cabeceras. |
| **Usabilidad** | 7/10 | **8.5/10** | Estabilidad de layout corregida (adiós flickering). |
| **Contenido** | 8/10 | **8.5/10** | Traducciones y subtítulos revisados. |
| **Rendimiento** | 8/10 | **9/10** | Carga de imágenes y transiciones optimizadas. |
| **Navegación** | 6.5/10 | **7/10** | Mejoras en flujo de modales, pendiente galería. |
| **⭐ NOTA MEDIA** | 7.6/10 | **8.4/10** | App estable, premium y lista para producción. |

---

## 🛠️ SEGUIMIENTO DE CORRECCIONES

### ✅ URGENTE (Resueltos 2026-05-09)
1. **Imagen Leñera:** Renombrada a minúsculas para evitar errores en Linux/Firebase.
2. **Rutas en Gourmet:** Corregidas rutas relativas `./images` a rutas absolutas `/images`.
3. **Lavadero.webp:** Verificada existencia y carga correcta.
4. **Cierre de Modales:** Cambiado `history.back()` por `closeModal()` para evitar navegación accidental.

### ✨ MEJORAS APLICADAS (Lote 2 - 2026-05-09)
- Traducción completa de secciones de equipamiento.
- Subtítulos específicos para rutas de senderismo.
- Separación visual de normas y seguridad.
- Feedback visual al copiar la clave WiFi.
- Sugerencias rápidas en el chat de IA.

### 🚀 ESTABILIZACIÓN (Lote 3 - 2026-05-10)
- **Flickering Home:** Eliminado el salto visual mediante `min-height` fijo.
- **Saludo Dinámico:** Implementado en la Home según la hora del huésped.
- **Limpieza CSS:** Unificación de variables y eliminación de estilos redundantes.

---
*Documento actualizado el 2026-05-10 — La Guía de Alba v1.2*
