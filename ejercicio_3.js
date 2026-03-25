a =  Number(prompt("ingrese un número para mostrar un mes y en que estación de año se encuentra "))

switch (a) {
    case 1:
        alert("Enero - Invierno")
        break;
    case 2:
        alert("Febrero - Invierno")
        break;
    case 3:
        alert("Marzo - Primavera")
        break;
    case 4:
        alert("Abril - Primavera")
        break;
    case 5:
        alert("Mayo - Primavera")
        break;
    case 6:
        alert("Junio - Primavera")
        break;
    case 7:
        alert("Julio - Verano")
    case 8:
        alert("Agosto - Verano")
        break;
    case 9:
        alert("Septiembre - Verano")
        break;
    case 10:
        alert("Octubre - Otoño")
        break;
    case 11:
        alert("Noviembre - Otoño")
        break;
    case 12:
        alert("Diciembre - invierno")
        break;

    default:
        alert("El número seleccionado no representa ningun mes del año (1 -12)")
        break;
}