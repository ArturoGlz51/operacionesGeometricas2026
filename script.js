function calcularAreaTriangulo(base, altura) {
    base = Number(prompt("Ingresa la base:"));
    altura = Number(prompt("Ingresa la altura:"));
    area = (base * altura) / 2;
    alert("El area del triangulo es: " + area);
    console.log("El area del triangulo es: " + area);
}

function calcularAreaRectangulo(largo, ancho) {
    largo = Number(prompt("Ingresa el largo:"));
    ancho = Number(prompt("Ingresa el ancho:"));
    area = largo * ancho;
    alert("El area del rectangulo es: " + area);
    console.log("El area del rectangulo es: " + area);
}

function calcularPerimetroRectangulo(largo, ancho) {
    largo = Number(prompt("Ingresa el largo:"));
    ancho = Number(prompt("Ingresa el ancho:"));
    perimetro = 2 * (largo + ancho);
    alert("El perimetro del rectangulo es: " + perimetro);
    console.log("El perimetro del rectangulo es: " + perimetro);
}

function evalExpresionCuadratica(x) {
    x = Number(prompt("Ingresa el valor de x:"));
    let resultado = (x * x) + (10 * x) + 9;
    alert("El resultado de la expresion cuadratica es: " + resultado);
    console.log("El resultado de la expresion cuadratica es: " + resultado);
}

let seleccion = 0;
let continuar = true;
alert("Bienvenido al programa de calculos geometricos y algebraicos. Por favor, selecciona una opcion del menu para continuar.");

do {
    seleccion = Number(prompt("Selecciona una opcion:\n1. Calcular area de un triangulo\n2. Calcular area de un rectangulo\n3. Calcular perimetro de un rectangulo\n4. Evaluar expresion cuadratica\n5. Salir\n6. Informacion del Developer"));

    switch (seleccion) {
        case 1:
            calcularAreaTriangulo();
            break;
        case 2:
            calcularAreaRectangulo();
            break;
        case 3:
            calcularPerimetroRectangulo();
            break;
        case 4:
            evalExpresionCuadratica();
            break;
        case 5:
            continuar = false;
            alert("Developer: Arturo Gonzalez\nCurso: Programacion Web II\nGracias por usar el programa. ¡Hasta luego!");
            console.log("Developer: Arturo Gonzalez\nCurso: Programacion Web II\nGracias por usar el programa. ¡Hasta luego!");
            break;
        case 6:
            alert("Developer: Arturo Gonzalez\nCurso: Programacion Web II");
            console.log("Developer: Arturo Gonzalez\nCurso: Programacion Web II");
            break;
        default:
            alert("Opcion no valida. Por favor, selecciona una opcion del 1 al 6.");
    } 
} while (continuar);