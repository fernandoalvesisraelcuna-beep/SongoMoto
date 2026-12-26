
import { auth } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const SongoMoto = {
  appName: "SongoMoto",
  version: "0.1.0",
  location: "Vila de Songo",

  init() {
    console.log(`${this.appName} v${this.version} iniciado.`);
    this.updateStatus();
    this.observeAuthentication();
  },

  updateStatus() {
    const status = document.getElementById("app-status");

    if (status) {
      status.textContent = "Plataforma em preparação.";
    }
  },

  observeAuthentication() {
    onAuthStateChanged(auth, (user) => {
      console.log(
        user
          ? "Utilizador autenticado."
          : "Nenhum utilizador autenticado."
      );
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  SongoMoto.init();
});

