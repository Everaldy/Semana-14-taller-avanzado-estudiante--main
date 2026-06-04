# Informe de entrega - Semana 14

## 1. Datos generales

- Nombre del estudiante: Everaldy Ayala Usuga
                         Alejandra Valencia Villa 
                         Alejandro Velasquez Machado
- Grupo: Taller Avanzado
- Fecha: 2025-06-03
- Nombre del proyecto: Feria Rural Digital

## 2. Librerias instaladas

Marca las librerias que usaste despues de ejecutar `npm install`.

- [x] Vite
- [x] Bootstrap
- [x] Bootstrap Icons
- [x] Chart.js

## 3. Cambios realizados

| Numero | Problema inicial | Cambio aplicado | Archivo modificado | Tipo de mejora |
|---|---|---|---|---|
| 1 | Boton con texto `Click aqui` sin descripcion | Se cambio a `Revisar diagnostico del sitio` | index.html | Usabilidad |
| 2 | Texto principal con color `#b3b3b3` de bajo contraste | Se cambio a `#374151` para cumplir WCAG AA | src/styles.css | Accesibilidad |
| 3 | Funcion `mostrarDiagnosticoRapido` no definida causaba ReferenceError | Se definio la funcion correctamente en main.js | src/main.js | JS / Optimizacion |
| 4 | Campo de correo desalineado con clase `mt-md-4` extra | Se elimino la clase innecesaria para consistencia visual | index.html | Accesibilidad / CSS |
| 5 | Mensajes de error genericos para todos los campos | Se crearon mensajes especificos por cada campo del formulario | src/main.js | Usabilidad |
| 6 | Validacion de telefono no era estricta | Se aplico regex `/^\d{10}$/` para exigir exactamente 10 digitos | src/main.js | JS |
| 7 | Checkbox de autorizacion sin validacion | Se agrego validacion y mensaje de error especifico para el checkbox | src/main.js | JS |
| 8 | Select de taller sin atributo `value` en opciones | Se agregaron valores a cada `option` del select | index.html | Accesibilidad |
| 9 | Botones del formulario con texto generico | Se cambio `Enviar` por `Enviar inscripcion` y `Limpiar` por `Limpiar formulario` | index.html | Usabilidad |
| 10 | Funcion `showMessage` con logica ternaria anidada dificil de leer | Se reemplazo con un objeto de clases mas legible y mantenible | src/main.js | Optimizacion |

## 4. Pruebas realizadas

- [✅] Ejecute el proyecto con `npm run dev`.
- [✅] Revise la pagina en el navegador.
- [✅] Probe el formulario con datos vacios.
- [✅] Probe el formulario con telefono incorrecto.
- [✅] Probe el formulario con telefono de 10 digitos.
- [✅] Revise la consola del navegador.
- [✅] Ejecute `npm run check`.
- [✅] Revise la pagina en vista movil.

## 5. Evidencias

| Evidencia | Nombre del archivo |
|---|---|
| Antes de los cambios | antes-hero.png |
| Despues de los cambios | despues-hero.png |
| Consola sin errores | consola-sin-errores.png |
| Resultado de `npm run check` | npm-check-ok.png |
| Vista movil | vista-movil.png |

## 6. Recursos consultados

| Recurso consultado | Que aprendiste |
|---|---|
| MDN Web Docs - ARIA live regions (developer.mozilla.org) | Como usar `aria-live` y 
`role="alert"` para que los lectores de pantalla anuncien mensajes dinamicos del formulario 
sin recargar la pagina. |
| WCAG 2.1 Contrast Guidelines (w3.org) | Que el contraste minimo entre texto y fondo debe 
ser 4.5:1 para texto normal segun el nivel AA, y como verificar colores usando herramientas 
como el Contrast Checker. |

## 7. Reflexion final

1. Que fue lo mas dificil de corregir?
   Lo mas dificil fue identificar el error de consola producido por la funcion 
   `mostrarDiagnosticoRapido`, ya que el codigo llamaba una funcion que no existia y el 
   mensaje de error en consola no era inmediatamente obvio sin abrir las herramientas de 
   desarrollo del navegador. Tambien fue importante entender por que los mensajes genericos 
   no son suficientes para guiar al usuario.

2. Que aprendiste sobre accesibilidad?
   Aprendi que la accesibilidad no es un detalle opcional sino una parte fundamental del 
   desarrollo web. Elementos como el atributo `alt` en imagenes, los `label` asociados a 
   campos de formulario, el contraste de colores y el uso de `aria-live` permiten que 
   personas con discapacidades visuales o que usan lectores de pantalla puedan interactuar 
   con la pagina de forma efectiva.

3. Por que no basta con que una pagina simplemente funcione?
   Porque una pagina puede ejecutarse sin errores tecnicos y aun asi ser inutilizable para 
   muchos usuarios. Si los botones no explican su funcion, si los colores no tienen 
   suficiente contraste, si los formularios no dan retroalimentacion clara o si la 
   estructura no es semantica, la pagina excluye a usuarios con necesidades especiales y 
   genera una experiencia frustrante para todos.

4. Que mejora agregarias si tuvieras mas tiempo?
   Agregaria validacion en tiempo real para cada campo del formulario, es decir, que el 
   mensaje de error aparezca mientras el usuario escribe en lugar de esperar al envio. 
   Tambien implementaria un modo oscuro accesible y mejoraria el rendimiento cargando 
   Bootstrap e Icons de forma local desde `node_modules` en lugar de CDN externo.
