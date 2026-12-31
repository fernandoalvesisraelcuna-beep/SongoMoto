
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  ref,
  get,
  set
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

import { auth, database } from "./firebase.js";

/* =====================================
   1. ELEMENTOS
===================================== */

const $ = (id) => document.getElementById(id);

const el = {
  language: $("language-select"),
  heading: $("form-title"),
  description: $("auth-description"),
  tabs: $("auth-tabs"),
  loginTab: $("login-tab"),
  registerTab: $("register-tab"),
  form: $("auth-form"),
  nameGroup: $("name-group"),
  name: $("name"),
  email: $("email"),
  password: $("password"),
  reset: $("reset-password"),
  submit: $("submit-button"),
  google: $("google-button"),
  message: $("auth-message"),
  divider: $("auth-divider"),
  account: $("account-panel"),
  userEmail: $("user-email"),

  profileLoading: $("profile-loading"),
  rolePanel: $("role-panel"),
  passengerRole: $("passenger-role-button"),
  driverRole: $("driver-role-button"),
  profileStatus: $("profile-status"),
  profileStatusTitle: $("profile-status-title"),
  profileStatusDescription: $("profile-status-description"),

  logout: $("logout-button"),
  connection: $("connection-status"),
  connectionMessage: $("connection-message"),
  year: $("current-year")
};

/* =====================================
   2. TRADUÇÕES
===================================== */

const translations = {
  pt: {
    pageTitle: "SongoMoto | Mobilidade em Songo",
    pageDescription: "SongoMoto — Mobilidade simples, segura e acessível em Songo.",

    brandDescription: "Mobilidade que aproxima Songo",
    environmentLabel: "MOBILIDADE LOCAL",
    languageLabel: "Idioma",

    welcomeLine1: "A tua viagem",
    welcomeLine2: "começa aqui.",
    welcomeDescription: "Liga-te a taxistas de confiança e desloca-te por Songo com simplicidade, liberdade e segurança.",

    benefit1: "Viagens em Songo",
    benefit1Description: "Encontra opções de transporte perto de ti.",
    benefit2: "Negociação de tarifas",
    benefit2Description: "Combina o valor da tua viagem com o taxista.",
    benefit3: "Avaliação de viagens",
    benefit3Description: "Partilha a tua experiência depois da viagem.",

    presentationFooter: "SIMPLES. PRÓXIMO. SONGOMOTO.",

    sectionLabel: "BEM-VINDO À SONGOMOTO",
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

    orContinue: "OU CONTINUAR COM",
    googleButton: "Continuar com Google",

    accountTitle: "Sessão iniciada",
    accountDescription: "A tua conta está activa.",
    logoutButton: "Terminar sessão",

    connectionTitle: "Estado da ligação",
    connectionChecking: "A verificar ligação...",
    online: "Ligação à Internet disponível",
    offline: "Sem ligação à Internet",

    copyright: "Todos os direitos reservados.",
    footerLocation: "Vila de Songo · Cahora Bassa · Tete",
    footerTagline: "Mobilidade simples. Ligações reais.",

    enterName: "Introduz o teu nome completo.",
    enterEmail: "Introduz um endereço de e-mail válido.",
    enterPassword: "Introduz a tua palavra-passe.",
    shortPassword: "A palavra-passe deve ter pelo menos 6 caracteres.",

    loginSuccess: "Sessão iniciada com sucesso.",
    registerSuccess: "Conta criada com sucesso.",

    emailInUse: "Este endereço de e-mail já está registado.",
    invalidEmail: "O endereço de e-mail não é válido.",
    weakPassword: "A palavra-passe é demasiado fraca.",
    userNotFound: "Não foi encontrada uma conta com este e-mail.",
    wrongPassword: "A palavra-passe está incorrecta.",
    invalidCredentials: "E-mail ou palavra-passe incorrectos.",
    tooManyRequests: "Demasiadas tentativas. Tenta novamente mais tarde.",

    resetSent: "Foi enviado um e-mail para recuperar a tua palavra-passe.",
    resetError: "Não foi possível enviar o e-mail de recuperação.",
    googleError: "Não foi possível entrar com Google.",
    genericError: "Ocorreu um erro. Tenta novamente.",

    chooseRoleTitle: "Como pretendes utilizar o SongoMoto?",
    chooseRoleDescription: "Escolhe o teu tipo de conta. Esta escolha não poderá ser alterada sem autorização administrativa.",
    passengerRole: "Sou Passageiro",
    driverRole: "Sou Taxista",

    profileLoadError: "Não foi possível carregar o teu perfil. Verifica a ligação e tenta novamente.",

    passengerReadyTitle: "Perfil de Passageiro",
    passengerReadyDescription: "O teu perfil de passageiro está activo. A área de viagens será disponibilizada na próxima etapa.",

    driverPendingTitle: "Candidatura de Taxista pendente",
    driverPendingDescription: "O teu perfil foi registado e aguarda aprovação administrativa. Ainda não podes receber viagens.",

    driverApprovedTitle: "Taxista aprovado",
    driverApprovedDescription: "A tua conta de taxista foi aprovada. A Central do Taxista será disponibilizada na próxima etapa.",

    driverRejectedTitle: "Candidatura não aprovada",
    driverRejectedDescription: "A tua candidatura não foi aprovada. Contacta a administração para obter esclarecimentos.",

    processing: "A processar..."
  },

  en: {
    pageTitle: "SongoMoto | Mobility in Songo",
    pageDescription: "SongoMoto — Simple, safe and affordable mobility in Songo.",

    brandDescription: "Mobility that brings Songo closer",
    environmentLabel: "LOCAL MOBILITY",
    languageLabel: "Language",

    welcomeLine1: "Your journey",
    welcomeLine2: "starts here.",
    welcomeDescription: "Connect with trusted drivers and travel around Songo with simplicity, freedom and safety.",

    benefit1: "Rides in Songo",
    benefit1Description: "Find transport options near you.",
    benefit2: "Fare negotiation",
    benefit2Description: "Agree on your ride price with the driver.",
    benefit3: "Ride ratings",
    benefit3Description: "Share your experience after your ride.",

    presentationFooter: "SIMPLE. CLOSE. SONGOMOTO.",

    sectionLabel: "WELCOME TO SONGOMOTO",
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

    resetPassword: "I forgot my password",
    loginButton: "Sign in",
    registerButton: "Create account",

    orContinue: "OR CONTINUE WITH",
    googleButton: "Continue with Google",

    accountTitle: "Signed in",
    accountDescription: "Your account is active.",
    logoutButton: "Sign out",

    connectionTitle: "Connection status",
    connectionChecking: "Checking connection...",
    online: "Internet connection available",
    offline: "No internet connection",

    copyright: "All rights reserved.",
    footerLocation: "Vila de Songo · Cahora Bassa · Tete",
    footerTagline: "Simple mobility. Real connections.",

    enterName: "Enter your full name.",
    enterEmail: "Enter a valid email address.",
    enterPassword: "Enter your password.",
    shortPassword: "Password must contain at least 6 characters.",

    loginSuccess: "Signed in successfully.",
    registerSuccess: "Account created successfully.",

    emailInUse: "This email address is already registered.",
    invalidEmail: "The email address is invalid.",
    weakPassword: "The password is too weak.",
    userNotFound: "No account was found with this email.",
    wrongPassword: "The password is incorrect.",
    invalidCredentials: "Incorrect email or password.",
    tooManyRequests: "Too many attempts. Try again later.",

    resetSent: "A password recovery email has been sent.",
    resetError: "Could not send the recovery email.",
    googleError: "Could not sign in with Google.",
    genericError: "An error occurred. Please try again.",

    chooseRoleTitle: "How would you like to use SongoMoto?",
    chooseRoleDescription: "Choose your account type. This choice cannot be changed without administrator approval.",
    passengerRole: "I am a passenger",
    driverRole: "I am a driver",

    profileLoadError: "Could not load your profile. Check your connection and try again.",

    passengerReadyTitle: "Passenger profile",
    passengerReadyDescription: "Your passenger profile is active. The ride area will be available in the next stage.",

    driverPendingTitle: "Driver application pending",
    driverPendingDescription: "Your driver profile has been registered and is awaiting administrator approval. You cannot receive rides yet.",

    driverApprovedTitle: "Driver approved",
    driverApprovedDescription: "Your driver account has been approved. The Driver Centre will be available in the next stage.",

    driverRejectedTitle: "Application not approved",
    driverRejectedDescription: "Your application was not approved. Contact administration for more information.",

    processing: "Processing..."
  }
};

/* =====================================
   3. ESTADO
===================================== */

let language = localStorage.getItem("songomoto-language") || "pt";
let mode = "login";
let processing = false;

/* =====================================
   4. TRADUÇÃO
===================================== */

function t(key) {
  return translations[language]?.[key]
    || translations.pt[key]
    || key;
}

function setLanguage(value) {
  if (!translations[value]) return;

  language = value;
  localStorage.setItem("songomoto-language", value);

  document.documentElement.lang = value;
  document.title = t("pageTitle");

  const meta = document.querySelector('meta[name="description"]');

  if (meta) {
    meta.content = t("pageDescription");
  }

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });

  if (el.language) {
    el.language.value = value;
  }

  updateMode();
  updateConnection();
}

/* =====================================
   5. MENSAGENS
===================================== */

function showMessage(message, type = "info") {
  if (!el.message) return;

  el.message.textContent = message;
  el.message.className = `auth-message ${type}`;
  el.message.hidden = false;
}

function clearMessage() {
  if (!el.message) return;

  el.message.textContent = "";
  el.message.className = "auth-message";
  el.message.hidden = true;
}

function firebaseError(error) {
  const errors = {
    "auth/email-already-in-use": "emailInUse",
    "auth/invalid-email": "invalidEmail",
    "auth/weak-password": "weakPassword",
    "auth/user-not-found": "userNotFound",
    "auth/wrong-password": "wrongPassword",
    "auth/invalid-credential": "invalidCredentials",
    "auth/too-many-requests": "tooManyRequests"
  };

  return t(errors[error?.code] || "genericError");
}

/* =====================================
   6. MODO ENTRAR / REGISTAR
===================================== */

function updateMode() {
  const registering = mode === "register";

  el.nameGroup?.classList.toggle("hidden", !registering);

  el.loginTab?.classList.toggle("active", !registering);
  el.registerTab?.classList.toggle("active", registering);

  el.loginTab?.setAttribute("aria-selected", String(!registering));
  el.registerTab?.setAttribute("aria-selected", String(registering));

  if (el.heading) {
    el.heading.textContent = registering
      ? t("registerTab")
      : t("formTitle");
  }

  if (el.description) {
    el.description.textContent = registering
      ? t("registerButton")
      : t("authDescription");
  }

  const buttonText = el.submit?.querySelector("span");

  if (buttonText) {
    buttonText.textContent = registering
      ? t("registerButton")
      : t("loginButton");
  }

  if (el.reset) {
    el.reset.hidden = registering;
  }

  clearMessage();
}

function switchMode(value) {
  if (!["login", "register"].includes(value)) return;

  mode = value;
  updateMode();
}

/* =====================================
   7. VALIDAÇÃO
===================================== */

function validateForm() {
  const email = el.email?.value.trim() || "";
  const password = el.password?.value || "";
  const name = el.name?.value.trim() || "";

  if (mode === "register" && !name) {
    showMessage(t("enterName"), "error");
    return false;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage(t("enterEmail"), "error");
    return false;
  }

  if (!password) {
    showMessage(t("enterPassword"), "error");
    return false;
  }

  if (password.length < 6) {
    showMessage(t("shortPassword"), "error");
    return false;
  }

  return true;
}

/* =====================================
   8. PROCESSAMENTO
===================================== */

function setProcessing(value) {
  processing = value;

  if (el.submit) {
    el.submit.disabled = value;

    const span = el.submit.querySelector("span");

    if (span) {
      span.textContent = value
        ? t("processing")
        : mode === "register"
          ? t("registerButton")
          : t("loginButton");
    }
  }

  if (el.google) {
    el.google.disabled = value;
  }

  if (el.passengerRole) {
    el.passengerRole.disabled = value;
  }

  if (el.driverRole) {
    el.driverRole.disabled = value;
  }
}

/* =====================================
   9. REGISTO E LOGIN
===================================== */

async function handleAuth(event) {
  event.preventDefault();

  if (processing || !validateForm()) return;

  clearMessage();
  setProcessing(true);

  try {
    const email = el.email.value.trim();
    const password = el.password.value;

    if (mode === "register") {
      const name = el.name.value.trim();

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: name
      });

      showMessage(t("registerSuccess"), "success");

    } else {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      showMessage(t("loginSuccess"), "success");
    }

  } catch (error) {
    console.error("Authentication error:", error);
    showMessage(firebaseError(error), "error");

  } finally {
    setProcessing(false);
  }
}

/* =====================================
   10. GOOGLE
===================================== */

async function googleLogin() {
  if (processing) return;

  clearMessage();
  setProcessing(true);

  try {
    const provider = new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: "select_account"
    });

    await signInWithRedirect(auth, provider);

  } catch (error) {
    console.error("Google authentication error:", error);

    showMessage(t("googleError"), "error");
    setProcessing(false);
  }
}

async function checkGoogleRedirect() {
  try {
    await getRedirectResult(auth);

  } catch (error) {
    console.error("Google redirect error:", error);
    showMessage(firebaseError(error), "error");
  }
}

/* =====================================
   11. RECUPERAÇÃO DE PALAVRA-PASSE
===================================== */

async function resetPassword() {
  if (processing) return;

  const email = el.email?.value.trim() || "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage(t("enterEmail"), "error");
    el.email?.focus();
    return;
  }

  setProcessing(true);

  try {
    await sendPasswordResetEmail(auth, email);

    showMessage(t("resetSent"), "success");

  } catch (error) {
    console.error("Password reset error:", error);

    showMessage(
      error?.code === "auth/invalid-email"
        ? t("invalidEmail")
        : t("resetError"),
      "error"
    );

  } finally {
    setProcessing(false);
  }
}

/* =====================================
   12. PAINEL DA CONTA
===================================== */

function showAccount(user) {
  el.form?.classList.add("hidden");
  el.tabs?.classList.add("hidden");
  el.heading?.classList.add("hidden");
  el.divider?.classList.add("hidden");
  el.google?.classList.add("hidden");
  el.reset?.classList.add("hidden");

  el.account?.classList.remove("hidden");

  if (el.userEmail) {
    el.userEmail.textContent = user.email || "";
  }
}

function showAuth() {
  el.form?.classList.remove("hidden");
  el.tabs?.classList.remove("hidden");
  el.heading?.classList.remove("hidden");
  el.divider?.classList.remove("hidden");
  el.google?.classList.remove("hidden");

  el.account?.classList.add("hidden");

  updateMode();
}

function hideProfileViews() {
  if (el.profileLoading) el.profileLoading.hidden = true;
  if (el.rolePanel) el.rolePanel.hidden = true;
  if (el.profileStatus) el.profileStatus.hidden = true;
}

function showRoleChoice() {
  hideProfileViews();

  if (el.rolePanel) {
    el.rolePanel.hidden = false;
  }
}

function showProfileStatus(titleKey, descriptionKey) {
  hideProfileViews();

  if (el.profileStatusTitle) {
    el.profileStatusTitle.textContent = t(titleKey);
  }

  if (el.profileStatusDescription) {
    el.profileStatusDescription.textContent = t(descriptionKey);
  }

  if (el.profileStatus) {
    el.profileStatus.hidden = false;
  }
}

async function loadUserProfile(user) {
  hideProfileViews();

  if (el.profileLoading) {
    el.profileLoading.hidden = false;
  }

  try {
    const snapshot = await get(
      ref(database, `users/${user.uid}`)
    );

    if (!snapshot.exists()) {
      showRoleChoice();
      return;
    }

    const profile = snapshot.val();

    if (
      profile.role === "passenger" &&
      profile.status === "active"
    ) {
      showProfileStatus(
        "passengerReadyTitle",
        "passengerReadyDescription"
      );

    } else if (
      profile.role === "driver" &&
      profile.status === "pending"
    ) {
      showProfileStatus(
        "driverPendingTitle",
        "driverPendingDescription"
      );

    } else if (
      profile.role === "driver" &&
      profile.status === "approved"
    ) {
      showProfileStatus(
        "driverApprovedTitle",
        "driverApprovedDescription"
      );

    } else if (
      profile.role === "driver" &&
      profile.status === "rejected"
    ) {
      showProfileStatus(
        "driverRejectedTitle",
        "driverRejectedDescription"
      );

    } else {
      throw new Error("Perfil inválido ou estado não reconhecido.");
    }

  } catch (error) {
    console.error("Profile loading error:", error);

    hideProfileViews();

    showMessage(t("profileLoadError"), "error");
  }
}

/* =====================================
   13. ESCOLHA DO PERFIL
===================================== */

async function chooseRole(role) {
  const user = auth.currentUser;

  if (
    !user ||
    !["passenger", "driver"].includes(role) ||
    processing
  ) {
    return;
  }

  setProcessing(true);
  hideProfileViews();

  if (el.profileLoading) {
    el.profileLoading.hidden = false;
  }

  try {
    const profileRef = ref(
      database,
      `users/${user.uid}`
    );

    const existing = await get(profileRef);

    if (existing.exists()) {
      await loadUserProfile(user);
      return;
    }

    const profile = {
      uid: user.uid,
      name: user.displayName || "",
      email: user.email || "",
      role,
      status: role === "driver" ? "pending" : "active",
      createdAt: Date.now()
    };

    await set(profileRef, profile);

    await loadUserProfile(user);

  } catch (error) {
    console.error("Profile creation error:", error);

    hideProfileViews();

    showMessage(
      error?.code === "PERMISSION_DENIED"
        ? "A base de dados ainda não autoriza a criação de perfis. Precisamos de configurar as regras de segurança antes de testar."
        : t("genericError"),
      "error"
    );

    showRoleChoice();

  } finally {
    setProcessing(false);
  }
}

/* =====================================
   14. TERMINAR SESSÃO
===================================== */

async function logout() {
  try {
    await signOut(auth);
    clearMessage();

  } catch (error) {
    console.error("Logout error:", error);
    showMessage(firebaseError(error), "error");
  }
}

/* =====================================
   15. LIGAÇÃO À INTERNET
===================================== */

function updateConnection() {
  if (!el.connectionMessage) return;

  const online = navigator.onLine;

  el.connectionMessage.textContent = online
    ? t("online")
    : t("offline");

  el.connection?.classList.toggle("online", online);
  el.connection?.classList.toggle("offline", !online);
}

/* =====================================
   16. EVENTOS
===================================== */

function initializeEvents() {
  el.language?.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });

  el.loginTab?.addEventListener("click", () => {
    switchMode("login");
  });

  el.registerTab?.addEventListener("click", () => {
    switchMode("register");
  });

  el.form?.addEventListener("submit", handleAuth);

  el.google?.addEventListener("click", googleLogin);

  el.reset?.addEventListener("click", resetPassword);

  el.logout?.addEventListener("click", logout);

  el.passengerRole?.addEventListener("click", () => {
    chooseRole("passenger");
  });

  el.driverRole?.addEventListener("click", () => {
    chooseRole("driver");
  });

  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);
}

/* =====================================
   17. FIREBASE AUTH STATE
===================================== */

function initializeAuth() {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      showAccount(user);
      await loadUserProfile(user);

    } else {
      hideProfileViews();
      showAuth();
    }
  });
}

/* =====================================
   18. INICIALIZAÇÃO
===================================== */

async function initialize() {
  if (el.year) {
    el.year.textContent = new Date().getFullYear();
  }

  initializeEvents();

  setLanguage(language);

  updateConnection();

  await checkGoogleRedirect();

  initializeAuth();
}

initialize();
