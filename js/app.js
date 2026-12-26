
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const SongoMoto = {
  mode: "login",

  init() {
    this.elements();
    this.events();
    this.observeAuthentication();
  },

  elements() {
    this.loginTab = document.getElementById("login-tab");
    this.registerTab = document.getElementById("register-tab");
    this.form = document.getElementById("auth-form");
    this.nameField = document.getElementById("name-field");
    this.nameInput = document.getElementById("name");
    this.emailInput = document.getElementById("email");
    this.passwordInput = document.getElementById("password");
    this.formTitle = document.getElementById("form-title");
    this.submitButton = document.getElementById("submit-button");
    this.message = document.getElementById("auth-message");
    this.accountPanel = document.getElementById("account-panel");
    this.userEmail = document.getElementById("user-email");
    this.logoutButton = document.getElementById("logout-button");
    this.status = document.getElementById("app-status");
  },

  events() {
    this.loginTab.addEventListener("click", () => {
      this.setMode("login");
    });

    this.registerTab.addEventListener("click", () => {
      this.setMode("register");
    });

    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.handleAuthentication();
    });

    this.logoutButton.addEventListener("click", () => {
      this.logout();
    });
  },

  setMode(mode) {
    this.mode = mode;

    const registering = mode === "register";

    this.loginTab.classList.toggle("active", !registering);
    this.registerTab.classList.toggle("active", registering);

    this.nameField.classList.toggle("hidden", !registering);
    this.nameInput.required = registering;

    this.formTitle.textContent = registering
      ? "Criar nova conta"
      : "Bem-vindo de volta";

    this.submitButton.textContent = registering
      ? "Criar conta"
      : "Entrar";

    this.passwordInput.autocomplete = registering
      ? "new-password"
      : "current-password";

    this.clearMessage();
  },

  async handleAuthentication() {
    const email = this.emailInput.value.trim();
    const password = this.passwordInput.value;
    const name = this.nameInput.value.trim();

    if (!email || !password) {
      this.showMessage("Preencha todos os campos obrigatórios.", "error");
      return;
    }

    if (this.mode === "register") {
      if (name.length < 3) {
        this.showMessage("Introduza o seu nome completo.", "error");
        return;
      }

      if (password.length < 8) {
        this.showMessage(
          "A palavra-passe deve ter pelo menos 8 caracteres.",
          "error"
        );
        return;
      }
    }

    this.setLoading(true);

    try {
      if (this.mode === "register") {
        await this.register(name, email, password);
      } else {
        await this.login(email, password);
      }
    } catch (error) {
      console.error("Erro de autenticação:", error);
      this.showMessage(this.translateError(error.code), "error");
    } finally {
      this.setLoading(false);
    }
  },

  async register(name, email, password) {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name
    });

    this.showMessage(
      "Conta criada com sucesso. Bem-vindo ao SongoMoto!",
      "success"
    );
  },

  async login(email, password) {
    await signInWithEmailAndPassword(auth, email, password);

    this.showMessage(
      "Autenticação realizada com sucesso.",
      "success"
    );
  },

  async logout() {
    try {
      await signOut(auth);
      this.showMessage("Sessão terminada.", "success");
    } catch (error) {
      console.error(error);
      this.showMessage("Não foi possível terminar a sessão.", "error");
    }
  },

  observeAuthentication() {
    this.status.textContent = "A verificar autenticação...";

    onAuthStateChanged(auth, (user) => {
      if (user) {
        this.form.classList.add("hidden");
        this.loginTab.classList.add("hidden");
        this.registerTab.classList.add("hidden");

        this.accountPanel.classList.remove("hidden");

        this.userEmail.textContent =
          user.displayName || user.email;

        this.status.textContent = "Firebase ligado. Sessão autenticada.";
      } else {
        this.form.classList.remove("hidden");
        this.loginTab.classList.remove("hidden");
        this.registerTab.classList.remove("hidden");

        this.accountPanel.classList.add("hidden");

        this.status.textContent =
          "Firebase ligado. Nenhum utilizador autenticado.";
      }
    });
  },

  setLoading(loading) {
    this.submitButton.disabled = loading;
    this.loginTab.disabled = loading;
    this.registerTab.disabled = loading;

    this.submitButton.textContent = loading
      ? "A processar..."
      : this.mode === "register"
        ? "Criar conta"
        : "Entrar";
  },

  showMessage(message, type) {
    this.message.textContent = message;
    this.message.className = type;
  },

  clearMessage() {
    this.message.textContent = "";
    this.message.className = "";
  },

  translateError(code) {
    const errors = {
      "auth/email-already-in-use":
        "Este email já está registado.",

      "auth/invalid-email":
        "O endereço de email não é válido.",

      "auth/weak-password":
        "A palavra-passe é demasiado fraca.",

      "auth/invalid-credential":
        "Email ou palavra-passe incorrectos.",

      "auth/user-disabled":
        "Esta conta encontra-se desactivada.",

      "auth/too-many-requests":
        "Demasiadas tentativas. Tente novamente mais tarde.",

      "auth/network-request-failed":
        "Falha de ligação à Internet.",

      "auth/operation-not-allowed":
        "O método de autenticação ainda não está activado no Firebase."
    };

    return errors[code] ||
      "Ocorreu um erro. Verifique os dados e tente novamente.";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  SongoMoto.init();
});
