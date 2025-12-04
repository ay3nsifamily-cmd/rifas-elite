const totalBoletos = 1000;
const seleccionados = [];
const vendidos = [];  // Simulación de boletos vendidos

const contenedor = document.getElementById("boletos");
const btnComprar = document.getElementById("comprar");
const btnAzar = document.getElementById("aleatorio");

function crearBoletos() {
  for (let i = 1; i <= totalBoletos; i++) {
    const div = document.createElement("div");
    div.classList.add("boleto");
    div.textContent = i;

    if (vendidos.includes(i)) {
      div.classList.add("vendido");
    }

    div.addEventListener("click", () => {
      if (div.classList.contains("vendido")) return;

      if (div.classList.contains("seleccionado")) {
        div.classList.remove("seleccionado");
        const index = seleccionados.indexOf(i);
        if (index > -1) seleccionados.splice(index, 1);
      } else {
        div.classList.add("seleccionado");
        seleccionados.push(i);
      }
    });

    contenedor.appendChild(div);
  }
}

function actualizarVendidos() {
  vendidos.forEach(n => {
    const boleto = contenedor.children[n - 1];
    boleto.classList.remove("seleccionado");
    boleto.classList.add("vendido");
  });
}

btnComprar.addEventListener("click", () => {
  if (seleccionados.length === 0) {
    alert("Selecciona al menos un boleto.");
    return;
  }

  seleccionados.forEach(n => {
    vendidos.push(n);
    const boleto = contenedor.children[n - 1];
    boleto.classList.remove("seleccionado");
    boleto.classList.add("vendido");
  });

  alert(`Has comprado ${seleccionados.length} boleto(s): ${seleccionados.join(", ")}\n\nEnvíanos el comprobante por WhatsApp para validar.`);
  seleccionados.length = 0;
});

btnAzar.addEventListener("click", () => {
  // Buscar números no vendidos y no seleccionados
  const disponibles = [];
  for (let i = 1; i <= totalBoletos; i++) {
    if (!vendidos.includes(i) && !seleccionados.includes(i)) {
      disponibles.push(i);
    }
  }
  if (disponibles.length === 0) {
    alert("No hay boletos disponibles para seleccionar al azar.");
    return;
  }
  // Seleccionar uno al azar
  const randomIndex = Math.floor(Math.random() * disponibles.length);
  const numero = disponibles[randomIndex];

  // Seleccionar visualmente el boleto
  const boletoDiv = contenedor.children[numero - 1];
  boletoDiv.classList.add("seleccionado");
  seleccionados.push(numero);
});

crearBoletos();
actualizarVendidos();
