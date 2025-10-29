const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const cors = require("cors")
const bodyParser = require("body-parser")

const app = express()
const PORT = process.env.PORT || 3000
const JWT_SECRET = process.env.JWT_SECRET || "mihnati-tabuk-secret-key-2025"

// Middleware
app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

// In-memory database (replace with real database in production)
const users = []
const workshopRegistrations = []

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"]
  const token = authHeader && authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json({ error: "غير مصرح" })
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "رمز غير صالح" })
    }
    req.user = user
    next()
  })
}

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body

    // Validate input
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ error: "جميع الحقول مطلوبة" })
    }

    // Check if user exists
    const existingUser = users.find((u) => u.email === email)
    if (existingUser) {
      return res.status(400).json({ error: "البريد الإلكتروني مسجل بالفعل" })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)

    // Generate JWT token
    const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: "7d" })

    res.json({
      success: true,
      message: "تم إنشاء الحساب بنجاح",
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
      },
    })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: "البريد الإلكتروني وكلمة المرور مطلوبان" })
    }

    // Find user
    const user = users.find((u) => u.email === email)
    if (!user) {
      return res.status(401).json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" })
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })

    res.json({
      success: true,
      message: "تم تسجيل الدخول بنجاح",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email } = req.body

    const user = users.find((u) => u.email === email)
    if (!user) {
      return res.status(404).json({ error: "البريد الإلكتروني غير مسجل" })
    }

    // Generate verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Store code temporarily (in production, use Redis or database with expiration)
    user.resetCode = code
    user.resetCodeExpiry = Date.now() + 15 * 60 * 1000 // 15 minutes

    res.json({
      success: true,
      message: "تم إرسال كود التحقق",
      code, // In production, send via email instead
    })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/auth/verify-code", (req, res) => {
  try {
    const { email, code } = req.body

    const user = users.find((u) => u.email === email)
    if (!user) {
      return res.status(404).json({ error: "المستخدم غير موجود" })
    }

    if (!user.resetCode || user.resetCode !== code) {
      return res.status(400).json({ error: "كود التحقق غير صحيح" })
    }

    if (Date.now() > user.resetCodeExpiry) {
      return res.status(400).json({ error: "انتهت صلاحية الكود" })
    }

    res.json({ success: true, message: "تم التحقق بنجاح" })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/auth/reset-password", async (req, res) => {
  try {
    const { email, code, newPassword } = req.body

    const user = users.find((u) => u.email === email)
    if (!user) {
      return res.status(404).json({ error: "المستخدم غير موجود" })
    }

    if (!user.resetCode || user.resetCode !== code) {
      return res.status(400).json({ error: "كود التحقق غير صحيح" })
    }

    if (Date.now() > user.resetCodeExpiry) {
      return res.status(400).json({ error: "انتهت صلاحية الكود" })
    }

    // Hash new password
    user.password = await bcrypt.hash(newPassword, 10)
    delete user.resetCode
    delete user.resetCodeExpiry

    res.json({ success: true, message: "تم تغيير كلمة المرور بنجاح" })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/workshop/register", authenticateToken, (req, res) => {
  try {
    const { name, email, phone, education } = req.body

    // Check for duplicate registration
    const existing = workshopRegistrations.find((r) => r.email === email)
    if (existing) {
      return res.status(400).json({ error: "هذا البريد الإلكتروني مسجل مسبقاً في الورشة" })
    }

    const registration = {
      id: Date.now().toString(),
      userId: req.user.id,
      name,
      email,
      phone,
      education,
      createdAt: new Date().toISOString(),
    }

    workshopRegistrations.push(registration)

    res.json({
      success: true,
      message: "تم التسجيل بنجاح في ورشة فن تسويق المحتوى",
    })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.post("/api/contact", (req, res) => {
  try {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ error: "جميع الحقول مطلوبة" })
    }

    // In production, send email or save to database
    console.log("Contact form submission:", { name, email, message })

    res.json({
      success: true,
      message: "تم إرسال رسالتك بنجاح",
    })
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
