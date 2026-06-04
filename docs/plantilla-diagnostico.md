# Plantilla de diagnostico inicial

Completa esta plantilla antes de modificar el codigo.

## 1. Datos del estudiante

- Nombre: Alejandra Valencia Villa
- Everaldy Ayala Usuga
- Alejandro Velasquez Machado

- Grupo: 
- Fecha: 2025-06-03
- Modalidad: Grupo

## 2. Primera revision del sitio

Responde con tus palabras.

### Usabilidad

1. Que parte de la pagina te parece confusa?
   La seccion hero tenia un boton llamado `Click aqui` que no explicaba para que servia, lo 
   cual generaba confusion sobre la accion que se iba a ejecutar al presionarlo.

2. Que boton o texto deberia ser mas claro?
   El boton `Click aqui` debia cambiarse por un texto descriptivo. Se cambio a `Revisar 
   diagnostico del sitio` para que el usuario sepa exactamente que ocurrira al hacer clic. 
   Tambien los botones del formulario `Enviar` y `Limpiar` se mejoraron a `Enviar 
   inscripcion` y `Limpiar formulario`.

3. El formulario se entiende facilmente? Explica.
   En su estado inicial el formulario tenia problemas: el campo de correo no tenia el label 
   correctamente alineado, los mensajes de error eran genericos como `Debes completar todos 
   los campos` sin indicar cual campo especifico faltaba, y el select no tenia valores en 
   sus opciones. Despues de las correcciones el formulario es claro, con labels visibles, 
   mensajes especificos por campo y validaciones adecuadas.

### Accesibilidad

1. Las imagenes tienen texto alternativo?
   Si. La imagen principal `feria-rural.svg` tiene el atributo `alt` con la descripcion: 
   `Ilustracion de una feria rural digital con panel de datos y mesa de inscripcion`.

2. Los campos del formulario tienen etiquetas claras?
   Despues de la correccion si. Se verifico que cada `input` y `select` tuviera su `label` 
   con el atributo `for` correctamente apuntando al `id` del campo correspondiente. Tambien 
   se agrego `autocomplete` a los campos de nombre, correo y telefono.

3. El contraste de los textos permite leer sin dificultad?
   Inicialmente no. El parrafo principal usaba la clase `texto-bajo-contraste` con color 
   `#b3b3b3` sobre fondo claro, lo que no cumplia WCAG AA. Se corrigio a `#374151` que si 
   cumple el estandar de contraste minimo.

4. Los mensajes de error son claros?
   Despues de la correccion si. Se reemplazaron los mensajes genericos por mensajes 
   especificos para cada campo: nombre, correo, taller, telefono y checkbox de autorizacion.

### Diseno y estructura

1. La pagina esta organizada por secciones claras?
   Si. La pagina usa etiquetas semanticas correctas: `header`, `nav`, `main`, con secciones 
   identificadas por `id`: `inicio`, `problema`, `mejoras`, `datos` e `inscripcion`, y 
   cierra con `footer`.

2. Se ve bien en celular?
   Si. El proyecto usa Bootstrap con clases `col-md-6`, `col-lg-6`, `col-xl-3` y media 
   queries en el CSS para ajustar el tamano del titulo y el texto en pantallas menores a 
   576px.

3. Hay elementos visuales desordenados?
   Inicialmente el campo de correo tenia la clase `mt-md-4` que lo desalineaba respecto al 
   campo de nombre. Se elimino esa clase para mantener consistencia visual entre los campos 
   del formulario.

### JavaScript y consola

1. Que ocurre cuando haces clic en el boton `Click aqui`?
   En el proyecto original al hacer clic se ejecutaba `mostrarDiagnosticoRapido()` pero la 
   funcion no estaba definida, lo que generaba un error `ReferenceError: 
   mostrarDiagnosticoRapido is not defined` en la consola del navegador.

2. Aparece algun error en la consola?
   Si, aparecia un `ReferenceError` al hacer clic en el boton de diagnostico porque la 
   funcion llamada no existia en el archivo `src/main.js`.

3. Que archivo crees que debes revisar para corregirlo?
   El archivo `src/main.js`. Se debia definir la funcion `mostrarDiagnosticoRapido` antes 
   de que el evento `click` la invocara. La correccion consistio en agregar la definicion 
   completa de la funcion que muestra un mensaje informativo usando `showMessage`.

## 3. Capturas iniciales

Agrega aqui los nombres de tus capturas guardadas en `evidencias/`.

- 01_antes de los cambios.png
- 02_despues de los cambios.png
- 03_consola sin errores.png
- 04_resultado npm run check.png

## 4. Problemas encontrados

| Numero | Problema encontrado | Archivo relacionado | Prioridad |
|---|---|---|---|
| 1 | Boton con texto `Click aqui` sin descripcion de accion | index.html | Alta |
| 2 | Texto principal con contraste insuficiente (#b3b3b3) | src/styles.css | Alta |
| 3 | Funcion `mostrarDiagnosticoRapido` no definida generaba error de consola | src/main.
js | Alta |
| 4 | Campo de correo sin label correctamente alineado y con clase desalineadora | index.
html | Media |
| 5 | Mensajes de error genericos sin indicar campo especifico | src/main.js | Media |
| 6 | Validacion de telefono no verificaba exactamente 10 digitos | src/main.js | Media |
| 7 | Checkbox de autorizacion sin validacion en el formulario | src/main.js | Media |
| 8 | Select de taller sin valores en las opciones | index.html | Baja |
