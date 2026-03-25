a =  Number(prompt("ingrese un número para mostrar un mes y cuantos dias tiene"))

switch (a) {
    case 1:
        alert("Enero - Tiene 31 días")
        break;
    case 2:
        alert("Febrero - Tiene 28 días")
        break;
    case 3:
        alert("Marzo - Tiene 31 días")
        break;
    case 4:
        alert("Abril - Tiene 30 días")
        break;
    case 5:
        alert("Mayo - Tiene 31 días")
        break;
    case 6:
        alert("Junio - Tiene 30 días")
        break;
    case 7:
        alert("Julio - Tiene 31 días")
    case 8:
        alert("Agosto - Tiene 31 días")
        break;
    case 9:
        alert("Septiembre - Tiene 30 días")
        break;
    case 10:
        alert("Octubre - Tiene 31 días")
        break;
    case 11:
        alert("Noviembre - Tiene 30 días")
        break;
    case 12:
        alert("Diciembre - Tiene 31 días")
        break;

    default:
        alert("El número seleccionado no representa ningun mes del año (1 -12)")
        break;
}