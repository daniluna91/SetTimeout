// CAPTURA LA BANDERA
const banderasContainer = document.getElementById("banderas-container");
const banderas = ["Alpha", "Bravo", "Charlie", "Delta", "Echo"];

//Añado la funcion para que reciban la orden de ir a por las banderas
function capturarBanderas() {
  for (let i = 0; i < banderas.length; i++) {
    const nombreBandera = banderas[i];
    const retraso = (i + 1) * 1000;

    // setTimeout(() => { ... }, 1000 * i)
    // - setTimeout retrasa la ejecución del código dentro de su función.
    // - La función flecha se ejecutará después del tiempo indicado (segundo argumento).
    // - IMPORTANTE: la función se guarda para ejecutarse luego, no se ejecuta inmediatamente.
    setTimeout(() => {
      const mensaje = document.createElement("p");
      mensaje.textContent = "Capturando punto: " + nombreBandera;
      banderasContainer.appendChild(mensaje);

      if (i === banderas.length - 1) {
        const final = document.createElement("p");
        final.textContent = "Hemos dominado la batalla, se han cagao!";
        final.style.fontWeight = "bold";
        banderasContainer.appendChild(final);
      }
    }, retraso);
  }
}
capturarBanderas();

//
const enemigosContainer = document.getElementById("enemigos-container");
const enemigos = ["camperos", "snipers", "juggers", "tanques", "helicoptero"];

// añado la funcion para que empiece a morir gente.
function eliminarEnemigos() {
  for (let i = 0; i < enemigos.length; i++) {
    const enemigoActual = enemigos[i];
    const retraso = (i + 1) * 1000;

    setTimeout(() => {
      const mensaje = document.createElement("p");
      let texto = "Enemigo eliminado: " + enemigoActual;

      if (enemigoActual === "juggernaut") {
        texto = "Cuidao!... Jugger eliminado.";
      } else if (enemigoActual === "helicoptero") {
        texto = "Helicoptero derribao!";
      }

      mensaje.textContent = texto;
      enemigosContainer.appendChild(mensaje);

      if (i === enemigos.length - 1) {
        const final = document.createElement("p");
        final.textContent = "Misión cumplida. Equipo Bravo avanza.";
        final.style.color = "#ffcc00";
        enemigosContainer.appendChild(final);
      }
    }, retraso);
  }
}

// pa que salga despues de los enemigos
setTimeout(eliminarEnemigos, 6000);
