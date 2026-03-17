// Datos
var datos = [
  { nombre: "iPhone", categoria: "Telefonos", año: 2021 },
  { nombre: "MacBook", categoria: "Portatiles", año: 2023 },
  { nombre: "iPad", categoria: "Tablets", año: 2022 }
];

// Variables
var editando = -1;
var filtro = "";
var columnaOrden = "nombre";
var ordenAsc = true;

// Elementos
var tabla = document.getElementById("tabla");
var nom = document.getElementById("nombre");
var cat = document.getElementById("categoria");
var an = document.getElementById("año");
var guardar = document.getElementById("guardar");
var cancelar = document.getElementById("cancelar");
var buscar = document.getElementById("buscar");

// Guardar
guardar.onclick = function() {
  if (nom.value == "" || cat.value == "" || an.value == "") {
    alert("Completa todo");
    return;
  }
  
  if (editando == -1) {
    datos.push({
      nombre: nom.value,
      categoria: cat.value,
      año: parseInt(an.value)
    });
  } else {
    datos[editando].nombre = nom.value;
    datos[editando].categoria = cat.value;
    datos[editando].año = parseInt(an.value);
    editando = -1;
    cancelar.style.display = "none";
  }
  
  nom.value = "";
  cat.value = "";
  an.value = "";
  
  mostrar();
};

// Cancelar
cancelar.onclick = function() {
  editando = -1;
  cancelar.style.display = "none";
  nom.value = "";
  cat.value = "";
  an.value = "";
};

// Buscar
buscar.onkeyup = function() {
  filtro = buscar.value.toLowerCase();
  mostrar();
};

// Ordenar
function ordenar(col) {
  if (columnaOrden == col) {
    ordenAsc = !ordenAsc;
  } else {
    columnaOrden = col;
    ordenAsc = true;
  }
  mostrar();
}

// Editar
function editar(i) {
  nom.value = datos[i].nombre;
  cat.value = datos[i].categoria;
  an.value = datos[i].año;
  editando = i;
  cancelar.style.display = "inline";
}

// Eliminar
function eliminar(i) {
  if (confirm("Eliminar?")) {
    datos.splice(i, 1);
    if (editando == i) {
      editando = -1;
      cancelar.style.display = "none";
      nom.value = "";
      cat.value = "";
      an.value = "";
    }
    mostrar();
  }
}

function mostrar() {
  // Filtrar
  var filtrados = [];
  for (var i = 0; i < datos.length; i++) {
    var d = datos[i];
    if (filtro == "" ||
        d.nombre.toLowerCase().indexOf(filtro) != -1 ||
        d.categoria.toLowerCase().indexOf(filtro) != -1 ||
        d.año.toString().indexOf(filtro) != -1) {
      filtrados.push(d);
    }
  }
  
  // Ordenar
  for (var i = 0; i < filtrados.length - 1; i++) {
    for (var j = 0; j < filtrados.length - i - 1; j++) {
      var a = filtrados[j][columnaOrden];
      var b = filtrados[j+1][columnaOrden];
      
      if (typeof a == "string") a = a.toLowerCase();
      if (typeof b == "string") b = b.toLowerCase();
      
      if (ordenAsc) {
        if (a > b) {
          var temp = filtrados[j];
          filtrados[j] = filtrados[j+1];
          filtrados[j+1] = temp;
        }
      } else {
        if (a < b) {
          var temp = filtrados[j];
          filtrados[j] = filtrados[j+1];
          filtrados[j+1] = temp;
        }
      }
    }
  }
  
  // Generar HTML
  var html = "";
  for (var i = 0; i < filtrados.length; i++) {
    var d = filtrados[i];
    
    // Buscar indice real
    var idx = -1;
    for (var j = 0; j < datos.length; j++) {
      if (datos[j].nombre == d.nombre &&
          datos[j].categoria == d.categoria &&
          datos[j].año == d.año) {
        idx = j;
        break;
      }
    }
    
    html += "<tr>";
    html += "<td>" + d.nombre + "</td>";
    html += "<td>" + d.categoria + "</td>";
    html += "<td>" + d.año + "</td>";
    html += "<td>";
    html += "<button class='editar' onclick='editar(" + idx + ")'>Editar</button>";
    html += "<button class='eliminar' onclick='eliminar(" + idx + ")'>Eliminar</button>";
    html += "</td>";
    html += "</tr>";
  }
  
  tabla.innerHTML = html;
}

nom.onkeypress = function(e) {
  if (e.key == "Enter") {
    guardar.click();
  }
};
cat.onkeypress = function(e) {
  if (e.key == "Enter") {
    guardar.click();
  }
};
an.onkeypress = function(e) {
  if (e.key == "Enter") {
    guardar.click();
  }
};
buscar.onkeypress = function(e) {
  if (e.key == "Enter") {
    filtro = buscar.value.toLowerCase();
    mostrar();
  }
};

mostrar();