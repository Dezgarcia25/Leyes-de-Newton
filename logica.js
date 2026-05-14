// ELEMENTOS HTML
const caja = document.getElementById("caja");
const mover = document.getElementById("mover");
const reiniciar = document.getElementById("reiniciar");
const fuerzaFlecha = document.querySelector(".fuerza");
const friccionFlecha = document.querySelector(".friccion");
const pesoFlecha = document.querySelector(".peso");
const normalFlecha = document.querySelector(".normal");

// RESULTADOS
const resultadoNormal =document.getElementById("resultadoNormal");
const resultadoFriccion = document.getElementById("resultadoFriccion");
const resultadoPeso = document.getElementById("resultadoPeso");
const resultadoAceleracion = document.getElementById("resultadoAceleracion");
// BOTON MOVER
mover.addEventListener("click", function(){
    // ENTRADAS
    let masa = parseFloat(document.getElementById("masa").value);
    let mu = parseFloat(document.getElementById("friccionValor").value);
    let fuerza = parseFloat(document.getElementById("fuerzaValor").value);
    let angulo = parseFloat(document.getElementById("angulo").value);
    const gravedad=9.8;

    // VALIDACION
    if(
        isNaN(masa) ||
        isNaN(mu) ||
        isNaN(fuerza) ||
        isNaN(angulo)
    ){

        alert("Completa todos los datos");

        return;
    }
 
    // CONVERTIR A RADIANES
    let radianes = angulo * Math.PI / 180;

   
    // COMPONENTES DE LA FUERZA
    let fuerzaX = fuerza * Math.cos(radianes);
    let fuerzaY = fuerza * Math.sin(radianes);

    // FORMULAS
    let peso = masa * gravedad;
    let normal = peso - fuerzaY;
    let friccion = mu * normal;
    let fuerzaNeta = fuerzaX - friccion;
    let aceleracion = fuerzaNeta / masa;

    
    // MOSTRAR RESULTADOS
    resultadoNormal.textContent = normal.toFixed(2) + " N";
    resultadoFriccion.textContent = friccion.toFixed(2) + " N";
    resultadoPeso.textContent = peso.toFixed(2) + " N";
    resultadoAceleracion.textContent = aceleracion.toFixed(2) + " m/s²";

    
    // MOVIMIENTO
        caja.style.left = "700px";
        
        fuerzaFlecha.style.display = "none";
        friccionFlecha.style.display = "none";
        pesoFlecha.style.display = "none";
        normalFlecha.style.display = "none";
});

// BOTON REINICIAR
reiniciar.addEventListener("click", function(){

    // REGRESAR CAJA
    caja.style.left = "110px";

    // LIMPIAR RESULTADOS

    resultadoNormal.textContent = "0 N";
    resultadoFriccion.textContent = "0 N";
    resultadoPeso.textContent = "0 N";
    resultadoAceleracion.textContent = "0 m/s²";

  // LIMPIAR INPUTS
    document.getElementById("masa").value = "";
    document.getElementById("friccionValor").value = "";
    document.getElementById("fuerzaValor").value = "";
    document.getElementById("angulo").value = "";
    
    fuerzaFlecha.style.display = "block";
    friccionFlecha.style.display = "block";
    pesoFlecha.style.display = "block";
    normalFlecha.style.display = "block";
});