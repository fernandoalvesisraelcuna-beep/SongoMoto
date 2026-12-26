
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";


const SongoMoto = {

  mode: "login",
  language: "pt",
  currentUser: null,

  translations: {

    pt: {
      language: "Idioma",
      brandDescription: "Mobilidade simples, segura e local.",
      environment: "AMBIENTE DE TESTES",

      welcome: "Bem-vindo ao",
      welcomeDescription: "Entre na sua conta ou crie uma nova.",

      eyebrow: "MOBILIDADE EM SONGO",
      benefit1: "Mobilidade local",
      benefit1Desc: "Ligamos pessoas e destinos.",
      benefit2: "Simples e conveniente",
      benefit2Desc: "Uma experiência pensada para Songo.",
      benefit3: "Uma nova forma de viajar",
      benefit3Desc: "A mobilidade está a evoluir.",
      locationShort: "SONGO · CAHORA BASSA · TETE",

      login: "Entrar",
      register: "Criar conta",
      loginTitle: "Bem-vindo de volta",
      registerTitle: "Criar nova conta",
      authDescription: "Aceda à sua conta para continuar.",

      name: "Nome completo",
      namePlaceholder: "Introduza o seu nome",
      email: "Endereço de email",
      emailPlaceholder: "exemplo@email.com",
      password: "Palavra-passe",
      passwordPlaceholder: "Mínimo de 8 caracteres",

      forgotPassword: "Esqueci-me da palavra-passe",
      resetSending: "A enviar email...",
      resetSuccess: "Email de recuperação enviado. Verifique a sua caixa de entrada.",
      resetInvalidEmail: "Introduza um endereço de email válido.",

      submitLogin: "Entrar",
      submitRegister: "Criar conta",
      processing: "A processar...",

      googleButton: "Entrar com Google",
      googleLoading: "A ligar ao Google...",
      googleError: "Não foi possível entrar com Google.",
      googlePopupClosed: "A janela de autenticação foi fechada.",
      googlePopupBlocked: "O navegador bloqueou a janela de autenticação. Permita pop-ups e tente novamente.",
      googleUnauthorized: "Este domínio não está autorizado no Firebase.",
      googleAccountConflict: "Este email já está associado a outro método de autenticação.",

      divider: "OU",
      statusTitle: "SongoMoto",

      accountTitle: "Sessão iniciada",
      accountDescription: "Conta autenticada:",
      logout: "Terminar sessão",
      logoutSuccess: "Sessão terminada.",

      registerSuccess: "Conta criada com sucesso. Bem-vindo ao SongoMoto!",
      loginSuccess: "Autenticação realizada com sucesso.",
      googleSuccess: "Entrada com Google realizada com sucesso.",

      authChecking: "A verificar autenticação...",
      authConnected: "Firebase ligado. Sessão autenticada.",
      authDisconnected: "Firebase ligado. Nenhum utilizador autenticado.",

      footerLocation: "Vila de Songo · Cahora Bassa · Tete",
      footerTagline: "Movendo Songo, conectando pessoas.",

      nameTooShort: "O nome deve ter pelo menos 3 caracteres.",
      emailRequired: "Preencha o endereço de email.",
      passwordRequired: "Introduza a palavra-passe.",
      passwordTooShort: "A palavra-passe deve ter pelo menos 8 caracteres.",

      emailAlreadyUsed: "Este email já está registado.",
      invalidEmail: "O endereço de email não é válido.",
      weakPassword: "A palavra-passe é demasiado fraca.",
      invalidCredentials: "Email ou palavra-passe incorrectos.",
      userDisabled: "Esta conta encontra-se desactivada.",
      tooManyRequests: "Demasiadas tentativas. Tente novamente mais tarde.",
      networkError: "Falha de ligação à Internet.",
      operationDisabled: "Este método de autenticação não está activado no Firebase.",
      userNotFound: "Não foi encontrada uma conta com este endereço de email.",

      genericError: "Ocorreu um erro. Verifique os dados e tente novamente.",
      logoutError: "Não foi possível terminar a sessão.",
      resetError: "Não foi possível enviar o email de recuperação."
    },

    en: {
      language: "Language",
      brandDescription: "Simple, safe and local mobility.",
      environment: "TEST ENVIRONMENT",

      welcome: "Welcome to",
      welcomeDescription: "Sign in or create a new account.",

      eyebrow: "MOBILITY IN SONGO",
      benefit1: "Local mobility",
      benefit1Desc: "Connecting people and destinations.",
      benefit2: "Simple and convenient",
      benefit2Desc: "An experience designed for Songo.",
      benefit3: "A new way to travel",
      benefit3Desc: "Mobility is evolving.",
      locationShort: "SONGO · CAHORA BASSA · TETE",

      login: "Sign in",
      register: "Create account",
      loginTitle: "Welcome back",
      registerTitle: "Create a new account",
      authDescription: "Access your account to continue.",

      name: "Full name",
      namePlaceholder: "Enter your name",
      email: "Email address",
      emailPlaceholder: "example@email.com",
      password: "Password",
      passwordPlaceholder: "At least 8 characters",

      forgotPassword: "Forgot my password",
      resetSending: "Sending email...",
      resetSuccess: "Password recovery email sent. Check your inbox.",
      resetInvalidEmail: "Enter a valid email address.",

      submitLogin: "Sign in",
      submitRegister: "Create account",
      processing: "Processing...",

      googleButton: "Continue with Google",
      googleLoading: "Connecting to Google...",
      googleError: "Could not sign in with Google.",
      googlePopupClosed: "The authentication window was closed.",
      googlePopupBlocked: "The browser blocked the authentication window. Allow pop-ups and try again.",
      googleUnauthorized: "This domain is not authorised in Firebase.",
      googleAccountConflict: "This email is already associated with another sign-in method.",

      divider: "OR",
      statusTitle: "SongoMoto",

      accountTitle: "Signed in",
      accountDescription: "Authenticated account:",
      logout: "Sign out",
      logoutSuccess: "You have signed out.",

      registerSuccess: "Account created successfully. Welcome to SongoMoto!",
      loginSuccess: "Authentication successful.",
      googleSuccess: "Google sign-in successful.",

      authChecking: "Checking authentication...",
      authConnected: "Firebase connected. User authenticated.",
      authDisconnected: "Firebase connected. No user authenticated.",

      footerLocation: "Vila de Songo · Cahora Bassa · Tete",
      footerTagline: "Moving Songo, connecting people.",

      nameTooShort: "Your name must contain at least 3 characters.",
      emailRequired: "Enter your email address.",
      passwordRequired: "Enter your password.",
      passwordTooShort: "Your password must contain at least 8 characters.",

      emailAlreadyUsed: "This email is already registered.",
      invalidEmail: "The email address is invalid.",
      weakPassword: "The password is too weak.",
      invalidCredentials: "Incorrect email or password.",
      userDisabled: "This account has been disabled.",
      tooManyRequests: "Too many attempts. Please try again later.",
      networkError: "Internet connection failed.",
      operationDisabled: "This authentication method is not enabled in Firebase.",
      userNotFound: "No account was found with this email address.",

      genericError: "An error occurred. Check your details and try again.",
      logoutError: "Could not sign out.",
      resetError: "Could not send the password recovery email."
    }

  },


  init() {
    this.elements();
    this.loadLanguage();
    this.events();
    this.observeAuthentication();
  },


  elements() {

    this.loginTab = document.getElementById("login-tab");
    this.registerTab = document.getElementById("register-tab");

    this.languageSelect = document.getElementById("language-select");

    this.form = document.getElementById("auth-form");
    this.nameField = document.getElementById("name-field");

    this.nameInput = document.getElementById("name");
    this.emailInput = document.getElementById("email");
    this.passwordInput = document.getElementById("password");

    this.formTitle = document.getElementById("form-title");
    this.authDescription = document.getElementById("auth-description");

    this.submitButton = document.getElementById("submit-button");
    this.resetButton = document.getElementById("reset-password-button");

    this.googleButton = document.getElementById("google-button");
    this.googleButtonText = document.getElementById("google-button-text");

    this.authDivider = document.querySelector(".auth-divider");

    this.message = document.getElementById("auth-message");

    this.accountPanel = document.getElementById("account-panel");
    this.accountTitle = document.getElementById("account-title");
    this.accountDescription = document.getElementById("account-description");

    this.userEmail = document.getElementById("user-email");
    this.logoutButton = document.getElementById("logout-button");

    this.status = document.getElementById("app-status");
    this.statusTitle = document.getElementById("status-title");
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

    this.resetButton.addEventListener("click", () => {
      this.resetPassword();
    });

    this.googleButton.addEventListener("click", () => {
      this.loginWithGoogle();
    });

    this.logoutButton.addEventListener("click", () => {
      this.logout();
    });

    this.languageSelect.addEventListener("change", (event) => {
      this.setLanguage(event.target.value);
    });
  },


  loadLanguage() {

    let savedLanguage = "pt";

    try {
      savedLanguage =
        localStorage.getItem("songomoto-language") || "pt";
    } catch (error) {
      console.warn("Não foi possível carregar o idioma guardado.");
    }

    this.setLanguage(
      savedLanguage === "en" ? "en" : "pt",
      false
    );
  },


  setLanguage(language, save = true) {

    this.language = language === "en" ? "en" : "pt";

    if (save) {
      try {
        localStorage.setItem(
          "songomoto-language",
          this.language
        );
      } catch (error) {
        console.warn("Não foi possível guardar o idioma.");
      }
    }

    document.documentElement.lang = this.language;

    this.languageSelect.value = this.language;

    const t = this.translations[this.language];

    const elements = {
      "language-label": t.language,
      "brand-description": t.brandDescription,
      "environment-label": t.environment,
      "welcome-description": t.welcomeDescription,
      "auth-description": t.authDescription,
      "google-button-text": t.googleButton,
      "account-title": t.accountTitle,
      "account-description": t.accountDescription,
      "logout-button": t.logout,
      "footer-location": t.footerLocation,
      "status-title": t.statusTitle
    };

    Object.entries(elements).forEach(([id, value]) => {

      const element = document.getElementById(id);

      if (element) {
        element.textContent = value;
      }

    });

    const welcomeTitle = document.getElementById("welcome-title");

    if (welcomeTitle) {
      welcomeTitle.innerHTML =
        `${t.welcome} <span>SongoMoto.</span>`;
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {

      const key = element.dataset.i18n;

      if (t[key]) {
        element.textContent = t[key];
      }

    });

    this.nameInput.placeholder = t.namePlaceholder;
    this.emailInput.placeholder = t.emailPlaceholder;
    this.passwordInput.placeholder = t.passwordPlaceholder;

    const staticTexts = [
      [".eyebrow", t.eyebrow],
      [".benefit:nth-child(1) strong", t.benefit1],
      [".benefit:nth-child(1) span", t.benefit1Desc],
      [".benefit:nth-child(2) strong", t.benefit2],
      [".benefit:nth-child(2) span", t.benefit2Desc],
      [".benefit:nth-child(3) strong", t.benefit3],
      [".benefit:nth-child(3) span", t.benefit3Desc],
      [".presentation-bottom span:last-child", t.locationShort],
      [".auth-divider small", t.divider],
      [".footer-tagline", t.footerTagline]
    ];

    staticTexts.forEach(([selector, value]) => {

      const element = document.querySelector(selector);

      if (element) {
        element.textContent = value;
      }

    });

    this.updateModeLabels();

    if (this.currentUser) {
      this.status.textContent = t.authConnected;
    } else {
      this.status.textContent = t.authDisconnected;
    }

    this.clearMessage();
  },


  updateModeLabels() {

    const t = this.translations[this.language];

    const registering = this.mode === "register";

    this.loginTab.textContent = t.login;
    this.registerTab.textContent = t.register;

    this.formTitle.textContent = registering
      ? t.registerTitle
      : t.loginTitle;

    this.submitButton.textContent = registering
      ? t.submitRegister
      : t.submitLogin;

    this.resetButton.classList.toggle("hidden", registering);

    this.passwordInput.autocomplete = registering
      ? "new-password"
      : "current-password";
  },


  setMode(mode) {

    this.mode = mode;

    const registering = mode === "register";

    this.loginTab.classList.toggle("active", !registering);
    this.registerTab.classList.toggle("active", registering);

    this.nameField.classList.toggle("hidden", !registering);

    this.nameInput.required = registering;

    this.updateModeLabels();
    this.clearMessage();
  },


  async handleAuthentication() {

    const t = this.translations[this.language];

    const email = this.emailInput.value.trim();
    const password = this.passwordInput.value;
    const name = this.nameInput.value.trim();

    if (!email) {
      this.showMessage(t.emailRequired, "error");
      return;
    }

    if (!password) {
      this.showMessage(t.passwordRequired, "error");
      return;
    }

    if (this.mode === "register") {

      if (name.length < 3) {
        this.showMessage(t.nameTooShort, "error");
        return;
      }

      if (password.length < 8) {
        this.showMessage(t.passwordTooShort, "error");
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

      this.showMessage(
        this.translateError(error.code),
        "error"
      );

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
      this.translations[this.language].registerSuccess,
      "success"
    );
  },


  async login(email, password) {

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    this.showMessage(
      this.translations[this.language].loginSuccess,
      "success"
    );
  },


  async loginWithGoogle() {

    const t = this.translations[this.language];

    const provider = new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: "select_account"
    });

    this.googleButton.disabled = true;
    this.googleButtonText.textContent = t.googleLoading;

    this.clearMessage();

    try {

      await signInWithPopup(auth, provider);

      this.showMessage(
        this.translations[this.language].googleSuccess,
        "success"
      );

    } catch (error) {

      console.error("Erro no acesso Google:", error);

      this.showMessage(
        this.translateError(error.code),
        "error"
      );

    } finally {

      this.googleButton.disabled = false;

      this.googleButtonText.textContent =
        this.translations[this.language].googleButton;
    }
  },


  async resetPassword() {

    const t = this.translations[this.language];

    const email = this.emailInput.value.trim();

    if (!email || !this.emailInput.checkValidity()) {

      this.showMessage(
        t.resetInvalidEmail,
        "error"
      );

      this.emailInput.focus();

      return;
    }

    this.resetButton.disabled = true;
    this.resetButton.textContent = t.resetSending;

    try {

      await sendPasswordResetEmail(auth, email);

      this.showMessage(
        t.resetSuccess,
        "success"
      );

    } catch (error) {

      console.error("Erro na recuperação:", error);

      this.showMessage(
        this.translateError(error.code),
        "error"
      );

    } finally {

      this.resetButton.disabled = false;

      this.resetButton.textContent =
        this.translations[this.language].forgotPassword;
    }
  },


  async logout() {

    const t = this.translations[this.language];

    try {

      await signOut(auth);

      this.showMessage(
        t.logoutSuccess,
        "success"
      );

    } catch (error) {

      console.error(error);

      this.showMessage(
        t.logoutError,
        "error"
      );
    }
  },


  observeAuthentication() {

    this.status.textContent =
      this.translations[this.language].authChecking;

    onAuthStateChanged(auth, (user) => {

      this.currentUser = user;

      if (user) {

        this.form.classList.add("hidden");
        this.loginTab.classList.add("hidden");
        this.registerTab.classList.add("hidden");

        this.googleButton.classList.add("hidden");
        this.authDivider.classList.add("hidden");

        this.accountPanel.classList.remove("hidden");

        this.userEmail.textContent =
          user.displayName || user.email || "";

        this.status.textContent =
          this.translations[this.language].authConnected;

      } else {

        this.form.classList.remove("hidden");
        this.loginTab.classList.remove("hidden");
        this.registerTab.classList.remove("hidden");

        this.googleButton.classList.remove("hidden");
        this.authDivider.classList.remove("hidden");

        this.accountPanel.classList.add("hidden");

        this.status.textContent =
          this.translations[this.language].authDisconnected;
      }

    });
  },


  setLoading(loading) {

    const t = this.translations[this.language];

    this.submitButton.disabled = loading;

    this.loginTab.disabled = loading;
    this.registerTab.disabled = loading;

    this.submitButton.textContent = loading
      ? t.processing
      : this.mode === "register"
        ? t.submitRegister
        : t.submitLogin;
  },


  showMessage(message, type) {

    this.message.textContent = message;

    this.message.className =
      `auth-message ${type}`;
  },


  clearMessage() {

    this.message.textContent = "";

    this.message.className =
      "auth-message";
  },


  translateError(code) {

    const t = this.translations[this.language];

    const errors = {

      "auth/email-already-in-use": "emailAlreadyUsed",
      "auth/invalid-email": "invalidEmail",
      "auth/weak-password": "weakPassword",
      "auth/invalid-credential": "invalidCredentials",
      "auth/user-disabled": "userDisabled",
      "auth/too-many-requests": "tooManyRequests",
      "auth/network-request-failed": "networkError",
      "auth/operation-not-allowed": "operationDisabled",
      "auth/user-not-found": "userNotFound",

      "auth/popup-closed-by-user": "googlePopupClosed",
      "auth/cancelled-popup-request": "googlePopupClosed",
      "auth/popup-blocked": "googlePopupBlocked",
      "auth/unauthorized-domain": "googleUnauthorized",
      "auth/account-exists-with-different-credential": "googleAccountConflict"

    };

    return t[errors[code]] || t.genericError;
  }

};


document.addEventListener("DOMContentLoaded", () => {
  SongoMoto.init();
});
