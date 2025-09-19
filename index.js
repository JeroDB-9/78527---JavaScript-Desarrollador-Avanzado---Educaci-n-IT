/* // BOM
window.navigator.geolocation.getCurrentPosition((posicion) => 
{
    console.log(posicion);
    console.log(posicion.coords)
}) 

/* window.navigator.clipboard.writeText('Esto se copiará al portapapeles')
*/


/* window.onload = function() 
{
    El evento Onload sirve para ejecutar código al cargarse la página
    console.log('Hola a Todos! Estamos cursando JS Avanzado!');
 
    document.getElementById("encabezado").innerHTML = "Educación IT";
} */


// DOM
// getElementById => Busca y devuelve 1 elemento HTML
/* const encabezado = document.getElementById("encabezado");
console.log(encabezado);
encabezado.className = "text-primary fw-bold";
encabezado.innerHTML = "Educación IT";
encabezado.title = "Academia de Cursos"; */
//document.getElementById("parrafo").innerHTML = "Curso de JS Avanzado";

// getelementsByClassName => Devuelve un array de elementos HTML
/* const paises = document.getElementsByClassName("paises");
console.log(paises);
paises[1].innerHTML = "Estados Unidos <b>(Norteamérica)</b>"; // permite ingresar contenido HTML
paises[5].innertext = "Australia <b>(Oceanía)</b>"; // permite ingresar texto en formato texto plano
paises[4].innerContent = "Australia <b>(Oceanía)</b>"; */

// getelementsByTagName => Devuelve un array de elementos HTML
/* const paises = document.getElementsByTagName("li");
console.log(paises); */

// querySelector => Permite seleccionar de una forma avanzada 1 elemento HTML
/* const pais = document.querySelector("p.paises")
console.log(pais);
const parrafo = document.querySelector("#parrafo");
parrafo.innerHTML = "Curso de JS Avanzado" */

/* querySelectorAll => Permite seleccionar de una forma avanzada más de 1 elemento HTML
const pais = document.querySelector("li.paises")
console.log(paises);
 Recorrer cada uno de los elementos del array
for (const pais of object) {
    pais.className = "text-success fw-bold";
} */

// createElement => Permite crear elementos HTML
/*const parrafo2 = document.createElement("p");
console.log(parrafo2);
parrafo2.id = "parrafo2";
parrafo2.innerHTML = "Ingresa a tu clase con ";
parrafo2.className = "text-warning fw-bold fs-1";
const zoom = document.createElement("span");
zoom.className = "text-primary fw-bold fs-1";
zoom.innerHTML = "Zoom";
parrafo2.append(zoom); 
//document.body.appendChild(parrafo2);
document.getElementById("contenido").appendChild(parrafo2); // Agrega al final igual que el append
// document.body.append(parrafo2);
// document.body.prepend(parrafo2); // Agrega al comienzo */

// Templete String o Plantilla Literal
/* const bebida = {id:1, nombre:"Coca-Cola", precio:3000};
let texto1 = "#" + bebida.id + " " + bebida.nombre + " $" + bebida.precio;
let texto2 = `#${bebida.id} ${bebida.nombre.toUpperCase()} $${bebida.precio}`; */

// Document create Fragment
/* const f = document.createDocumentFragment();
const names = ["susana", "andrea", "lorena"];
names.forEach(n => f.innerHTML += `<div>${n}</div>`);
document.getElementById("contenido").appendChild(f); */

// Renderizado de Contenidos HTML dinámico
/* const productos = [
    {id:1, nombre:"Hamburgesa", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXzqebG/200/200/original?country=ar"}
    ,{id:2, nombre:"Hamburguesa con Queso", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqX8TYcp/200/200/original?country=ar"}
    ,{id:3, nombre:"McFiesta", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXakvb9/200/200/original?country=ar"}
]

const contenido2 = document.getElementById("contenido2");
let contenidoHTML = "";

productos.forEach(Item => (
    contenido2.innerHTML += `<div class="col">
        <div class="card border-0 shadow p-3 mb-5 bg-body-tertiary rounded">
            <img src="${Item.imagen}" class="card-img-top" alt="Producto #${productos.id}">
            <div class="card-body">
                <h5 class="card-title">${Item.nombre}</h5>
            </div>
        </div>
    </div>`
))

contenido2.innerHTML = contenidoHTML; */

// Declaración de funciones
// Opción #1 clásica utilizando la palabra
/* function saludar(nombre) {
    alert("Hola, " + nombre);
} */

// Opción #2 => funcion anónima (funcion que no tiene nombre, pero es guardada es un variable, se recomienda usar const)
/* let saludar = function (nombre) {
    alert("Hola, " + nombre);
} */

// Opción #3 => funcion flecha o arrow function (funcion que no tiene nombre, se usa "=>" pero es guardada es una variable, se recomienda usar const)
/* const saludar = (nombre) => {
    alert("Hola, " + nombre);
}

saludar("Jere"); */

// Dataset
/* const data = { mostrar: false }
const elementoHTML = document.querySelector("*[data-if]");
console.log(elementoHTML.dataset.if);
if (elementoHTML.dataset.if != "false") {
    elementoHTML.innerHTML = "";
} */

// setAttribute 
/* const parrafo = document.getElementById("parrafo");
parrafo.setAttribute("title", "Nombre del Curso"); // Modificar el atributo title
parrafo.title = "Nombre del Curso"; // Modificar el propiedad title (es equivalente a setAttribute)
parrafo.innerHTML = "Curso de JavaScript Avanzado"; */

// getAttribute
/* const parrafo = document.getElementById("parrafo");
console.log(parrafo.getAttribute("title"));
parrafo.setAttribute("sarasa", "Nombre del Curso");
parrafo.innerHTML = "Holaaaa"; // Modificar el atributo title 
*/

