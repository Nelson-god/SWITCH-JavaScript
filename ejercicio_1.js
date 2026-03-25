a = Number(prompt("Ingrese un número del 1 al 7 para mostrarle un dia de la semana"))

switch (a) {
    case 1:
        alert("Lunes")   
        break;
    case 2: 
        alert("Martes")
        break;
    case 3:
        alert("Miercoles")
        break;
    case 4:
        alert("Jueves")
        break;
    case 5:
        alert("Viernes")
        break;
    case 6:
        alert("Sabado")
        break;
    case 7:
        alert("Domingo")
        break; 

    default:
        alert("Ese número no representa ningun dia de la semana (1-7)")
        break;
}