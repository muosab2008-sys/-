// Switch between login and register forms
const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")
const showRegisterBtn = document.getElementById("showRegister")
const showLoginBtn = document.getElementById("showLogin")

const API_URL = "https://your-api-url.com" // Declare API_URL variable
let currentResetEmail // Declare currentResetEmail variable
let generatedCode // Declare generatedCode variable
const forgotPasswordForm = document.getElementById("forgotPasswordFormElement") // Declare forgotPasswordForm variable
const verifyCodeForm = document.getElementById("verifyCodeForm") // Declare verifyCodeForm variable

showRegisterBtn.addEventListener("click", (e) => {
  e.preventDefault()
  loginForm.style.display = "none"
  registerForm.style.display = "block"
})

showLoginBtn.addEventListener("click", (e) => {
  e.preventDefault()
  registerForm.style.display = "none"
  loginForm.style.display = "block"
})

const registerFormElement = document.getElementById("registerFormElement")
const registerMessage = document.getElementById("registerMessage")

registerFormElement.addEventListener("submit", async (e) => {
  e.preventDefault()

  const name = document.getElementById("registerName").value
  const email = document.getElementById("registerEmail").value
  const phone = document.getElementById("registerPhone").value
  const password = document.getElementById("registerPassword").value
  const passwordConfirm = document.getElementById("registerPasswordConfirm").value

  // Validate passwords match
  if (password !== passwordConfirm) {
    registerMessage.textContent = "كلمات المرور غير متطابقة"
    registerMessage.className = "form-message error"
    return
  }

  // Validate password strength
  if (password.length < 8) {
    registerMessage.textContent = "كلمة المرور يجب أن تكون 8 أحرف على الأقل"
    registerMessage.className = "form-message error"
    return
  }

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, phone, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "فشل التسجيل")
    }

    // Store JWT token
    localStorage.setItem("token", data.token)
    localStorage.setItem("currentUser", JSON.stringify(data.user))

    registerMessage.textContent = data.message
    registerMessage.className = "form-message success"

    setTimeout(() => {
      window.location.href = "home.html"
    }, 1500)
  } catch (error) {
    registerMessage.textContent = error.message
    registerMessage.className = "form-message error"
  }
})

const loginFormElement = document.getElementById("loginFormElement")
const loginMessage = document.getElementById("loginMessage")

loginFormElement.addEventListener("submit", async (e) => {
  e.preventDefault()

  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "فشل تسجيل الدخول")
    }

    // Store JWT token
    localStorage.setItem("token", data.token)
    localStorage.setItem("currentUser", JSON.stringify(data.user))

    loginMessage.textContent = data.message
    loginMessage.className = "form-message success"

    setTimeout(() => {
      window.location.href = "home.html"
    }, 1000)
  } catch (error) {
    loginMessage.textContent = error.message
    loginMessage.className = "form-message error"
  }
})

// Login Form Handler

const forgotPasswordFormElement = document.getElementById("forgotPasswordFormElement")
const forgotMessage = document.getElementById("forgotMessage")

forgotPasswordFormElement.addEventListener("submit", async (e) => {
  e.preventDefault()

  const email = document.getElementById("forgotEmail").value
  currentResetEmail = email

  try {
    const response = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "فشل إرسال الكود")
    }

    generatedCode = data.code

    forgotMessage.innerHTML = `
      <div style="text-align: center; padding: 15px; background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 12px; color: white; margin: 10px 0;">
        <div style="font-size: 14px; margin-bottom: 8px;">كود التحقق الخاص بك:</div>
        <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; font-family: 'Courier New', monospace;">${generatedCode}</div>
        <div style="font-size: 12px; margin-top: 8px; opacity: 0.9;">يرجى حفظ هذا الكود لاستخدامه في الخطوة التالية</div>
      </div>
    `
    forgotMessage.className = "form-message success"

    setTimeout(() => {
      forgotPasswordForm.style.display = "none"
      verifyCodeForm.style.display = "block"
    }, 3000)
  } catch (error) {
    forgotMessage.textContent = error.message
    forgotMessage.className = "form-message error"
  }
})

// Verify Code Form Handler

// Resend code

// Reset Password Form Handler
