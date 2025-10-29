// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navLinks = document.getElementById("navLinks")

// Check if user is logged in
const currentUser = JSON.parse(localStorage.getItem("currentUser"))
if (!currentUser) {
  window.location.href = "index.html"
}

// Display user info in navbar
function displayUserInfo() {
  const navLinks = document.getElementById("navLinks")
  if (navLinks && currentUser) {
    const userMenuItem = document.createElement("li")
    userMenuItem.innerHTML = `
            <div class="user-menu">
                <span>مرحباً، ${currentUser.name}</span>
                <button class="btn-secondary" id="logoutBtn" style="padding: 0.5rem 1rem;">تسجيل الخروج</button>
            </div>
        `
    navLinks.appendChild(userMenuItem)

    // Logout functionality
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("currentUser")
      window.location.href = "index.html"
    })
  }
}

// Call display user info after DOM loads
displayUserInfo()

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })
}

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Hero Slideshow
let currentSlide = 0
const slides = document.querySelectorAll(".hero-slide")
const heroNext = document.getElementById("heroNext")
const heroPrev = document.getElementById("heroPrev")

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"))
  slides[index].classList.add("active")
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length
  showSlide(currentSlide)
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length
  showSlide(currentSlide)
}

if (heroNext) {
  heroNext.addEventListener("click", nextSlide)
}

if (heroPrev) {
  heroPrev.addEventListener("click", prevSlide)
}

// Auto slideshow
setInterval(nextSlide, 5000)

// Statistics Counter Animation
function animateCounter(element) {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000
  const step = target / (duration / 16)
  let current = 0

  const timer = setInterval(() => {
    current += step
    if (current >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current)
    }
  }, 16)
}

// Intersection Observer for Statistics
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll(".stat-number")
        counters.forEach((counter) => {
          if (counter.textContent === "0") {
            animateCounter(counter)
          }
        })
      }
    })
  },
  { threshold: 0.5 },
)

const statsSection = document.querySelector(".statistics")
if (statsSection) {
  statsObserver.observe(statsSection)
}

// Specializations Data
const specializationsData = {
  it: {
    title: "تقنية المعلومات",
    description: "عالم البرمجة والتطوير التقني يوفر فرصاً لا محدودة للإبداع والابتكار في العصر الرقمي.",
    subspecializations: [
      "هندسة البرمجيات",
      "أمن المعلومات",
      "علوم البيانات",
      "الذكاء الاصطناعي",
      "تطوير تطبيقات الويب",
      "تطوير تطبيقات الجوال",
    ],
    jobs: ["مطور برمجيات", "مهندس أمن سيبراني", "محلل بيانات", "مهندس ذكاء اصطناعي", "مطور Full Stack", "مهندس DevOps"],
    skills: [
      "لغات البرمجة (Python, JavaScript, Java)",
      "قواعد البيانات",
      "الحوسبة السحابية",
      "التفكير المنطقي",
      "حل المشكلات",
      "العمل الجماعي",
    ],
    salary: "8,000 - 25,000 ريال",
    demand: "عالي جداً - الطلب في تزايد مستمر",
  },
  medicine: {
    title: "الطب والعلوم الصحية",
    description: "مجال إنساني نبيل يهدف إلى رعاية صحة المجتمع وإنقاذ الأرواح.",
    subspecializations: ["الطب البشري", "طب الأسنان", "الصيدلة", "التمريض", "العلاج الطبيعي", "المختبرات الطبية"],
    jobs: ["طبيب عام", "طبيب أسنان", "صيدلي", "ممرض", "أخصائي علاج طبيعي", "فني مختبر"],
    skills: [
      "المعرفة الطبية العميقة",
      "التعاطف والرحمة",
      "مهارات التواصل",
      "الدقة والانتباه",
      "القدرة على العمل تحت الضغط",
      "التعلم المستمر",
    ],
    salary: "10,000 - 35,000 ريال",
    demand: "عالي جداً - حاجة مستمرة",
  },
  engineering: {
    title: "الهندسة",
    description: "بناء المستقبل من خلال الابتكار والتصميم الهندسي المتقدم.",
    subspecializations: [
      "الهندسة المدنية",
      "الهندسة الكهربائية",
      "الهندسة الميكانيكية",
      "هندسة البترول",
      "الهندسة الكيميائية",
      "هندسة العمارة",
    ],
    jobs: ["مهندس مدني", "مهندس كهربائي", "مهندس ميكانيكي", "مهندس بترول", "مهندس معماري", "مهندس مشاريع"],
    skills: [
      "الرياضيات والفيزياء",
      "التصميم الهندسي",
      "برامج CAD",
      "إدارة المشاريع",
      "التفكير التحليلي",
      "الإبداع والابتكار",
    ],
    salary: "7,000 - 30,000 ريال",
    demand: "عالي - خاصة في مشاريع البنية التحتية",
  },
  design: {
    title: "التصميم والإبداع",
    description: "التعبير الفني والإبداعي من خلال التصميم البصري والرقمي.",
    subspecializations: [
      "التصميم الجرافيكي",
      "تصميم UI/UX",
      "التصميم الداخلي",
      "الرسوم المتحركة",
      "التصوير الفوتوغرافي",
      "تصميم المنتجات",
    ],
    jobs: ["مصمم جرافيك", "مصمم UI/UX", "مصمم داخلي", "مصمم رسوم متحركة", "مصور فوتوغرافي", "مدير إبداعي"],
    skills: [
      "برامج Adobe Creative Suite",
      "الحس الفني",
      "الإبداع والابتكار",
      "فهم نظرية الألوان",
      "التواصل البصري",
      "إدارة الوقت",
    ],
    salary: "5,000 - 20,000 ريال",
    demand: "متوسط إلى عالي - متزايد مع التحول الرقمي",
  },
  business: {
    title: "إدارة الأعمال",
    description: "قيادة المشاريع والشركات نحو النجاح والنمو المستدام.",
    subspecializations: ["إدارة الأعمال", "المحاسبة", "التسويق", "الموارد البشرية", "ريادة الأعمال", "الإدارة المالية"],
    jobs: ["مدير أعمال", "محاسب", "مسوق", "مدير موارد بشرية", "رائد أعمال", "محلل مالي"],
    skills: [
      "القيادة والإدارة",
      "التخطيط الاستراتيجي",
      "التحليل المالي",
      "التفاوض",
      "التواصل الفعال",
      "اتخاذ القرارات",
    ],
    salary: "6,000 - 25,000 ريال",
    demand: "عالي - مطلوب في جميع القطاعات",
  },
  industry: {
    title: "الصناعة والإنتاج",
    description: "التصنيع والعمليات الإنتاجية التي تدعم الاقتصاد الوطني.",
    subspecializations: [
      "الهندسة الصناعية",
      "إدارة الإنتاج",
      "إدارة سلسلة الإمداد",
      "مراقبة الجودة",
      "الصيانة الصناعية",
      "السلامة المهنية",
    ],
    jobs: ["مهندس صناعي", "مدير إنتاج", "مدير سلسلة إمداد", "مراقب جودة", "فني صيانة", "أخصائي سلامة"],
    skills: ["إدارة العمليات", "تحسين الإنتاجية", "معايير الجودة", "السلامة المهنية", "حل المشكلات", "العمل الجماعي"],
    salary: "6,000 - 22,000 ريال",
    demand: "عالي - مع رؤية 2030",
  },
}

// Modal Functionality
const modal = document.getElementById("specModal")
const modalBody = document.getElementById("modalBody")
const modalClose = document.getElementById("modalClose")
const specCards = document.querySelectorAll(".spec-card")

specCards.forEach((card) => {
  card.addEventListener("click", () => {
    const specType = card.getAttribute("data-spec")
    const data = specializationsData[specType]

    modalBody.innerHTML = `
            <div class="modal-header">
                <h2>${data.title}</h2>
                <p>${data.description}</p>
            </div>
            
            <div class="modal-section">
                <h3>📚 التخصصات الفرعية</h3>
                <ul class="modal-list">
                    ${data.subspecializations.map((item) => `<li>${item}</li>`).join("")}
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>💼 الوظائف المتاحة</h3>
                <ul class="modal-list">
                    ${data.jobs.map((item) => `<li>${item}</li>`).join("")}
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>🎯 المهارات المطلوبة</h3>
                <ul class="modal-list">
                    ${data.skills.map((item) => `<li>${item}</li>`).join("")}
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>💰 متوسط الراتب</h3>
                <p style="font-size: 1.2rem; font-weight: 600; color: var(--primary);">${data.salary}</p>
            </div>
            
            <div class="modal-section">
                <h3>📈 الطلب في السوق</h3>
                <p style="font-size: 1.1rem; font-weight: 600; color: var(--success);">${data.demand}</p>
            </div>
        `

    modal.classList.add("active")
  })
})

if (modalClose) {
  modalClose.addEventListener("click", () => {
    modal.classList.remove("active")
  })
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active")
    }
  })
}

// Workshop Form
const workshopForm = document.getElementById("workshopForm")
const workshopMessage = document.getElementById("workshopMessage")

if (workshopForm) {
  workshopForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = new FormData(workshopForm)
    const email = formData.get("email")
    const phone = formData.get("phone")

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      workshopMessage.textContent = "البريد الإلكتروني غير صحيح"
      workshopMessage.className = "form-message error"
      return
    }

    const phoneRegex = /^05\d{8}$/
    if (!phoneRegex.test(phone)) {
      workshopMessage.textContent = "رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام"
      workshopMessage.className = "form-message error"
      return
    }

    const token = localStorage.getItem("token")
    if (!token) {
      workshopMessage.textContent = "يجب تسجيل الدخول أولاً"
      workshopMessage.className = "form-message error"
      return
    }

    try {
      const response = await fetch(`https://api.example.com/workshop/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: email,
          phone: phone,
          education: formData.get("education"),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل التسجيل")
      }

      workshopMessage.textContent = data.message
      workshopMessage.className = "form-message success"
      workshopForm.reset()
    } catch (error) {
      workshopMessage.textContent = error.message
      workshopMessage.className = "form-message error"
    }
  })
}

// Contact Form
const contactForm = document.getElementById("contactForm")
const contactMessage = document.getElementById("contactMessage")

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = new FormData(contactForm)
    const email = formData.get("email")

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      contactMessage.textContent = "البريد الإلكتروني غير صحيح"
      contactMessage.className = "form-message error"
      return
    }

    try {
      const response = await fetch(`https://api.example.com/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: email,
          message: formData.get("message"),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل الإرسال")
      }

      contactMessage.textContent = data.message
      contactMessage.className = "form-message success"
      contactForm.reset()
    } catch (error) {
      contactMessage.textContent = error.message
      contactMessage.className = "form-message error"
    }
  })
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
