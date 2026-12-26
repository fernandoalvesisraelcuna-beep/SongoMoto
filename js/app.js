
/*
 * SongoMoto
 * Aplicação de transporte por mototáxi em Songo.
 */

const SongoMoto = {
  appName: "SongoMoto",
  version: "0.1.0",
  location: "Vila de Songo",

  init() {
    console.log(`${this.appName} v${this.version} iniciado.`);
    this.updateStatus();
  },

  updateStatus() {
    const status = document.getElementById("app-status");

    if (status) {
      status.textContent = "Plataforma em preparação.";
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  SongoMoto.init();
});
