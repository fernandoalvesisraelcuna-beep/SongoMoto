
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

/* =========================================
   TRADUÇÕES
========================================= */

const translations = {
  pt: {
    pageTitle: "SongoMoto | Mobilidade em Songo",
    metaDescription: "SongoMoto — Mobilidade simples, segura e acessível em Songo.",

    languageLabel: "Idioma",
    languageAria: "Seleccionar idioma",

    environmentLabel: "MOBILIDADE LOCAL",
    welcomeTitle: "A tua viagem começa aqui.",
    welcomeDescription: "Liga-te a taxistas de confiança e desloca-te por Songo com simplicidade.",
    benefit1: "Viagens em Songo",
    benefit2: "Negociação de tarifas",
    benefit3: "Avaliação de viagens",
    brandDescription: "A mobilidade que aproxima Songo.",

    sectionLabel: "BEM-VINDO À SONGO MOTO",
    formTitle: "Acede à tua conta",
    authDescription: "Entra ou cria uma conta para começar.",

    loginTab: "Entrar",
    registerTab: "Criar conta",

    nameLabel: "Nome completo",
    namePlaceholder: "O teu nome",
    emailLabel: "E-mail",
    emailPlaceholder: "exemplo@email.com",
    passwordLabel: "Palavra-passe",
    passwordPlaceholder: "Mínimo de 6 caracteres",

    resetPassword: "Esqueci-me da palavra-passe",
    loginButton: "Entrar",
    registerButton: "Criar conta",
    googleButton: "Continuar com Google",
    orContinue: "OU CONTINUAR COM",

    accountTitle: "Sessão iniciada",
    accountDescription: "A tua conta está activa.",
    logoutButton: "Terminar sessão",

    connectionChecking: "A verificar ligação...",
    connectionOnline: "Ligação ao Firebase estabelecida.",
    connectionOffline: "Não foi possível verificar a ligação.",

    footerLocation: "Vila de Songo · Cahora Bassa · Tete",
    footerTagline: "Mobilidade simples. Ligações reais.",
    copyright: "Todos os direitos reservados.",

    authChecking: "A verificar sessão...",
    loginSuccess: "Sessão iniciada com sucesso.",
    registerSuccess: "Conta criada com sucesso.",
    logoutSuccess: "Sessão terminada.",
    googleRedirect: "A redireccionar para o Google...",
    resetSent: "Instruções de recuperação enviadas para o teu e-mail.",

    enterName: "Introduz o teu nome completo.",
    enterEmail: "Introduz um endereço de e-mail válido.",
    enterPassword: "A palavra-passe deve ter pelo menos 6 caracteres.",

    invalidCredential: "E-mail ou palavra-passe incorrectos.",
    emailInUse: "Este e-mail já está registado.",
    weakPassword: "A palavra-passe é demasiado fraca.",
    invalidEmail: "O endereço de e-mail não é válido.",
    networkError: "Erro de ligação. Verifica a tua Internet.",
    genericError: "Ocorreu um erro. Tenta novamente.",
    noUser: "Não existe uma sessão activa.",
    googleError: "Não foi possível iniciar sessão com Google.",

    confirmReset: "Introduz primeiro o teu e-mail para recuperar a palavra-passe.",
    confirmLogout: "Queres terminar a sessão?"
  },

  en: {
    pageTitle: "SongoMoto | Mobility in Songo",
    metaDescription: "SongoMoto — Simple, safe and accessible mobility in Songo.",

    languageLabel: "Language",
    languageAria: "Select language",

    environmentLabel: "LOCAL MOBILITY",
    welcomeTitle: "Your journey starts here.",
    welcomeDescription: "Connect with trusted motorcycle taxi drivers and move around Songo with ease.",
    benefit1: "Rides in Songo",
    benefit2: "Fare negotiation",
    benefit3: "Ride ratings",
    brandDescription: "Mobility that brings Songo closer.",

    sectionLabel: "WELCOME TO SONGO MOTO",
    formTitle: "Access your account",
    authDescription: "Sign in or create an account to get started.",

    loginTab: "Sign in",
    registerTab: "Create account",

    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "example@email.com",
    passwordLabel: "Password",
    passwordPlaceholder: "At least 6 characters",

    resetPassword: "Forgot my password",
    loginButton: "Sign in",
    registerButton: "Create account",
    googleButton: "Continue with Google",
    orContinue: "OR CONTINUE WITH",

    accountTitle: "Signed in",
    accountDescription: "Your account is active.",
    logoutButton: "Sign out",

    connectionChecking: "Checking connection...",
    connectionOnline: "Firebase connection established.",
    connectionOffline: "Could not verify the connection.",

    footerLocation: "Songo Village · Cahora Bassa · Tete",
    footerTagline: "Simple mobility. Real connections.",
    copyright: "All rights reserved.",

    authChecking: "Checking session...",
    loginSuccess: "Successfully signed in.",
    registerSuccess: "Account created successfully.",
    logoutSuccess: "Successfully signed out.",
    googleRedirect: "Redirecting to Google...",
    resetSent: "Password recovery instructions sent to your email.",

    enterName: "Enter your full name.",
    enterEmail: "Enter a valid email address.",
    enterPassword: "Password must contain at least 6 characters.",

    invalidCredential: "Incorrect email or password.",
    emailInUse: "This email is already registered.",
    weakPassword: "The password is too weak.",
    invalidEmail: "The email address is invalid.",
    networkError: "Connection error. Check your Internet.",
    genericError: "An error occurred. Please try again.",
    noUser: "There is no active session.",
    googleError: "Could not sign in with Google.",

    confirmReset: "Enter your email first to recover your password.",
    confirmLogout: "Do you want to sign out?"
  }
};

/* =========================================
   ELEMENTOS
========================================= */

const $ = (id) => document.getElementById(id);

const languageSelect = $("language-select");
const authForm = $("auth-form");

let currentLanguage = localStorage.getItem("songomoto-language") || "pt";
let currentMode = "login";

const t = (key) =>
  translations[currentLanguage]?.[key] ??
  translations.pt[key] ??
  key;

/* =========================================
   TRADUÇÃO GLOBAL
========================================= */

function setLanguage(language) {
  currentLanguage = translations[language] ? language : "pt";

  localStorage.setItem("songomoto-language", currentLanguage);

  document.documentElement.lang = currentLanguage;
  document.title = t("pageTitle");

  const metaDescription = document.querySelector(
    'meta[name="description"]'
  );

  if (metaDescription) {
    metaDescription.content = t("metaDescription");
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (translations[currentLanguage][key] !== undefined) {
      element.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;

    if (translations[currentLanguage][key] !== undefined) {
      element.placeholder = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;

    if (translations[currentLanguage][key] !== undefined) {
      element.setAttribute("aria-label", t(key));
    }
  });

  if (languageSelect) {
    languageSelect.value = currentLanguage;
  }

  updateAuthMode();
  updateConnectionStatus();
}

languageSelect?.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

/* =========================================
   MENSAGENS
========================================= */

function showMessage(message, type = "") {
  const element = $("auth-message");

  if (!element) return;

  element.textContent = message;
  element.className = `message ${type}`;
}

function getFirebaseError(error) {
  const code = error?.code || "";

  const errors = {
    "auth/invalid-credential": "invalidCredential",
    "auth/wrong-password": "invalidCredential",
    "auth/user-not-found": "invalidCredential",
    "auth/email-already-in-use": "emailInUse",
    "auth/weak-password": "weakPassword",
    "auth/invalid-email": "invalidEmail",
    "auth/network-request-failed": "networkError",
    "auth/popup-closed-by-user": "googleError",
    "auth/operation-not-allowed": "googleError"
  };

  return t(errors[code] || "genericError");
}

/* =========================================
   MODO ENTRAR / REGISTAR
========================================= */

function updateAuthMode() {
  const registerMode = currentMode === "register";

  $("name-group")?.classList.toggle("hidden", !registerMode);

  $("form-title").textContent = registerMode
    ? t("registerTab")
    : t("formTitle");

  $("auth-description").textContent = registerMode
    ? t("registerButton")
    : t("authDescription");

  $("submit-button").querySelector("span").textContent = registerMode
    ? t("registerButton")
    : t("loginButton");

  $("login-tab").classList.toggle("active", !registerMode);
  $("register-tab").classList.toggle("active", registerMode);

  $("password").autocomplete = registerMode
    ? "new-password"
    : "current-password";

  showMessage("");
}

$("login-tab").addEventListener("click", () => {
  currentMode = "login";
  updateAuthMode();
});

$("register-tab").addEventListener("click", () => {
  currentMode = "register";
  updateAuthMode();
});

/* =========================================
   AUTENTICAÇÃO E-MAIL
========================================= */

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = $("name").value.trim();
  const email = $("email").value.trim();
  const password = $("password").value;

  if (currentMode === "register" && !name) {
    showMessage(t("enterName"), "error");
    return;
  }

  if (!email) {
    showMessage(t("enterEmail"), "error");
    return;
  }

  if (password.length < 6) {
    showMessage(t("enterPassword"), "error");
    return;
  }

  const submitButton = $("submit-button");
  submitButton.disabled = true;

  try {
    if (currentMode === "register") {
      await createUserWithEmailAndPassword(auth, email, password);
      showMessage(t("registerSuccess"), "success");
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      showMessage(t("loginSuccess"), "success");
    }
  } catch (error) {
    console.error("Authentication error:", error);
    showMessage(getFirebaseError(error), "error");
  } finally {
    submitButton.disabled = false;
  }
});

/* =========================================
   GOOGLE
========================================= */

const googleProvider = new GoogleAuthProvider();

$("google-button").addEventListener("click", async () => {
  try {
    showMessage(t("googleRedirect"), "info");

    await signInWithRedirect(auth, googleProvider);
  } catch (error) {
    console.error("Google authentication error:", error);
    showMessage(getFirebaseError(error), "error");
  }
});

/* =========================================
   RESULTADO DO REDIRECT GOOGLE
========================================= */

async function handleGoogleRedirectResult() {
  try {
    const result = await getRedirectResult(auth);

    if (result?.user) {
      showMessage(t("loginSuccess"), "success");
    }
  } catch (error) {
    console.error("Google redirect error:", error);
    showMessage(getFirebaseError(error), "error");
  }
}

/* =========================================
   RECUPERAR PALAVRA-PASSE
========================================= */

$("reset-password").addEventListener("click", async () => {
  const email = $("email").value.trim();

  if (!email) {
    showMessage(t("confirmReset"), "error");
    $("email").focus();
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    showMessage(t("resetSent"), "success");
  } catch (error) {
    console.error("Password reset error:", error);
    showMessage(getFirebaseError(error), "error");
  }
});

/* =========================================
   TERMINAR SESSÃO
========================================= */

$("logout-button").addEventListener("click", async () => {
  if (!confirm(t("confirmLogout"))) return;

  try {
    await signOut(auth);
    showMessage(t("logoutSuccess"), "success");
  } catch (error) {
    console.error("Logout error:", error);
    showMessage(getFirebaseError(error), "error");
  }
});

/* =========================================
   ESTADO DA CONTA
========================================= */

onAuthStateChanged(auth, (user) => {
  const accountPanel = $("account-panel");
  const authElements = [
    $("auth-form"),
    $("login-tab"),
    $("register-tab"),
    $("google-button"),
    $("reset-password"),
    $("form-title"),
    $("auth-description")
  ];

  if (user) {
    accountPanel.classList.remove("hidden");

    authElements.forEach((element) => {
      if (element) element.classList.add("hidden");
    });

    $("user-email").textContent = user.email || "";
  } else {
    accountPanel.classList.add("hidden");

    authElements.forEach((element) => {
      if (element) element.classList.remove("hidden");
    });

    updateAuthMode();
  }
});

/* =========================================
   ESTADO DA LIGAÇÃO
========================================= */

function updateConnectionStatus() {
  const element = $("connection-status");

  if (!element) return;

  element.textContent = navigator.onLine
    ? t("connectionOnline")
    : t("connectionOffline");
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

/* =========================================
   INICIALIZAÇÃO
========================================= */

$("current-year").textContent = new Date().getFullYear();

setLanguage(currentLanguage);

updateConnectionStatus();

handleGoogleRedirectResult();
