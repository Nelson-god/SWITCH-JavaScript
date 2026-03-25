a = Number(prompt("Ingresa un número "))
b = Number(prompt("Ingresa un segundo número "))
c = Number(prompt("Ingresa un tercer número "))
d = Number(prompt("Selecciona que operación basica necesita realizar\n1. Suma\n2. Resta\n3.Multiplicar\n4. División"))

switch (d) {
    case 1:
        alert("SUMA\nResultado es:" + (a+b+c))    
        break;
    case 2:
        alert("RESTA\n El resultado es:"+ (a - b -c))
        break;
    case 3:
        alert("Multiplicar\n El resultado es:"+ (a * b * c))
        break;
    case 4:
        alert("División\nEl resultado es:"+ (a/b/c))
        break;
    default:
        alert("Operación Básica no disponible")
        break;
}