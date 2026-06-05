// ─── AUTHENTICATION MANAGEMENT ─────────────────────

/**
 * Menangkap data dari form HTML saat disubmit
 * Sesuai dengan target onsubmit="handleLoginForm(event)" di login.html
 */
function handleLoginForm(event) {
  event.preventDefault();

  const email = document.getElementById("emailInput").value.trim();
  const password = document.getElementById("passwordInput").value;
  const role = document.getElementById("roleSelect").value;

  // Validasi input kosong di sisi frontend
  if (!email || !password || !role) {
    showAlert("Please fill in all fields", "error");
    return;
  }

  // Validasi akun demo sesuai kesepakatan kredensial
  if (password !== "demo123") {
    showAlert("Invalid credentials. Use password: demo123 for demo", "error");
    return;
  }

  // Jika lolos validasi dasar, jalankan proses login utama
  handleLogin(email, password, role);
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser") || "null");
}

function setCurrentUser(user) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

function handleLogin(email, password, role) {
  if (!email || !password || !role) {
    showAlert("Please fill in all fields", "error");
    return false;
  }

  // Demo authentication - in production, validate against backend
  const user = {
    email,
    role,
    name: email.split("@")[0],
    loginTime: new Date().toISOString(),
  };

  setCurrentUser(user);
  showAlert("Login successful! Redirecting...", "success");

  // Route to appropriate dashboard
  const dashboards = {
    Patient: "patient-dashboard.html",
    Doctor: "doctor-dashboard.html",
    Admin: "admin-dashboard.html",
  };

  // Berikan sedikit delay agar user sempat melihat alert sukses sebelum pindah halaman
  setTimeout(() => {
    window.location.href = dashboards[role] || "patient-dashboard.html";
  }, 1000);

  return true;
}

function handleForgotPassword(event) {
  event.preventDefault();
  showAlert("Password reset link sent to your email", "info");
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

function checkRole(requiredRole) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return false;
  }
  if (user.role !== requiredRole) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

// ─── ALERT / TOAST MANAGEMENT ──────────────────────
function showAlert(message, type = "info") {
  const alertDiv = document.createElement("div");
  alertDiv.className = `alert alert-${type}`;
  alertDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    max-width: 400px;
    z-index: 9999;
    animation: slideIn 0.3s ease-out;
  `;
  alertDiv.innerHTML = `
    <span>${message}</span>
  `;
  document.body.appendChild(alertDiv);
  setTimeout(() => alertDiv.remove(), 3000);
}

// ─── SIDEBAR MANAGEMENT ────────────────────────────
function initSidebar() {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");

  if (!hamburger) return;

  hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
  });

  if (overlay) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
    });
  }

  // Close sidebar on nav link click
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (item.getAttribute("href") !== "login.html") {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
      }
    });
  });
}

function openSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  if (sidebar) sidebar.classList.add("open");
  if (overlay) overlay.classList.add("show");
}

function closeSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  if (sidebar) sidebar.classList.remove("open");
  if (overlay) overlay.classList.remove("show");
}

// ─── PASSWORD VISIBILITY TOGGLE ────────────────────
function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  const toggleBtn = document.getElementById("passwordToggle");

  if (input) {
    if (input.type === "password") {
      input.type = "text";
      if (toggleBtn) toggleBtn.style.color = "#2563eb"; // Highlight warna biru saat password terlihat
    } else {
      input.type = "password";
      if (toggleBtn) toggleBtn.style.color = "#94a3b8"; // Reset ke warna abu-abu semula
    }
  }
}

// ─── INITIALIZE ON DOCUMENT LOAD ───────────────────
document.addEventListener("DOMContentLoaded", () => {
  initSidebar();

  // Add animation styles secara dinamis agar aman tanpa konfigurasi CSS tambahan
  const style = document.createElement("style");
  style.innerHTML = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
});
