const totalBoletos = 1000;
const seleccionados = [];

const contenedor = document.getElementById("boletos");

// Modal
const modal = document.getElementById("cliente-modal");
const btnComprar = document.getElementById("comprar");
const btnCerrar = document.getElementById("cerrar-modal");
const btnContinuar = document.getElementById("continuar-pago");

function crearBoletos() {
  for (let i = 1; i <= totalBoletos; i++) {
    const b = document.createElement("div");
    b.className = "boleto";
    b.textContent = i;

    b.onclick = () => {
      b.classList.toggle("seleccionado");
      if (b.classList.contains("seleccionado")) {
        seleccionados.push(i);
      } else {
        seleccionados.splice(seleccionados.indexOf(i), 1);
      }
    };

    contenedor.appendChild(b);
  }
}

btnComprar.onclick = () => {
  if (seleccionados.length === 0) {
    alert("Selecciona al menos un boleto.");
    return;
  }
  modal.style.display = "flex";
};

btnCerrar.onclick = () => modal.style.display = "none";

btnContinuar.onclick = () => {
  modal.style.display = "none";
  alert("Datos enviados correctamente.");
};

crearBoletos();

  seleccionados.push(numero);
});

crearBoletos();
actualizarVendidos();

