let nombre, edad, direccion, movil, email;

nombre = prompt("Digite su nombre:"); //se piden datos al usuario
edad = prompt("Digite su edad:");
direccion = prompt("Digite su direccion:");
movil = prompt("Digite su movil:");
email = prompt("Digite su email:");

console.log("Tus datos personales son: ", nombre, edad, direccion, movil, email);
document.write("Tu nombre es; ", nombre, "<br>"); 
document.write("Tu edad es; ", edad, "<br>");
document.write("Tu direccion es; ", direccion, "<br>");
document.write("Tu movil es; ", movil, "<br>");
document.write("Tu email es; ", email);