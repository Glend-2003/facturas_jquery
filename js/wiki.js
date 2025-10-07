/* 
* AUTOR: M.Sc. Olivier Blanco Sandí
*/


// ===== jQuery =====

// jQuery manejador de eventos
$(document).on('evento', 'selector', function(e) { });

// Reemplazar html contenido en un elemento
$("#componente").html('<b>Contenido</b>');

// Ubicar un elemento que está dentro de otro
$("#componente").find('selector');

// Eliminar el contenido de un elemento
$("#componente").empty();

// Agregar contenido o elementos a un elemento
$("#componente").append(contenido);


// ===== Arrays en JS =====

// Array asociativo (objeto)
let arreglo_asociativo = {
    atributo1: "",
    atributo2: 5,
    atributo3: false,
};

// Recorrer un Array
arreglo.forEach(function(item) { });

// Agregar elemento a un Array
detalles.push(item);

// Buscar un elemento dentro de un Array por su ID
let index = arreglo.findIndex(item => item.id === idAEliminar);

// Eliminar un elemento dentro de un Array
arreglo.splice(index, 1);

// Convertir Array a JSON
let jsonString = JSON.stringify(arreglo);

// Convertir JSON a Array
let arregloDesdeJSON = JSON.parse(jsonString);

// Imprimir en consola
console.log("Título", valor);
console.log("Cualquier cosa...");