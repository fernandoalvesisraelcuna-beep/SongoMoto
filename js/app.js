
import { auth } from "./firebase.js";
import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const SongoMoto = {
  init() {
    this.updateStatus("A verificar ligação ao Firebase...");

    onAuthStateChanged(
      auth,
      (user) => {
        if (user) {
          this.updateStatus("Firebase ligado. Sessão autenticada.");
        } else {
          this.updateStatus("Firebase ligado. Nenhum utilizador autenticado.");
        }
      },
      (error) => {
        console.error("Erro Firebase:", error);
        this.updateStatus("Erro na ligação ao Firebase. Verifique a configuração.");
      }
    );
  },

  updateStatus(message) {
    const element = document.getElementById("app-status");

    if (element) {
      element.textContent = message;
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  SongoMoto.init();
});
