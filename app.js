function cargarUsuarios(){

fetch("https://jsonplaceholder.typicode.com/users")

.then(function(response){

return response.json();

})

.then(function(data){

let lista = document.getElementById("lista");

// limpiar lista
lista.innerHTML = "";

// recorrer datos
data.forEach(function(usuario){

let li = document.createElement("li");

li.textContent = usuario.name + " - " + usuario.email;

lista.appendChild(li);

});

})

.catch(function(error){

console.log("Error:", error);

});

}