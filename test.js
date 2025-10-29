const currentUser = JSON.parse(localStorage.getItem("currentUser"))
if (!currentUser) {
  window.location.href = "index.html"
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navLinks = document.getElementById("navLinks")

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })
}

// Test Questions
const questions = [
  {
    question: "ما هو نوع المهام التي تفضل القيام بها؟",
    options: [
      { text: "حل المشكلات التقنية والبرمجة", field: "it", weight: 3 },
      { text: "مساعدة الناس ورعايتهم", field: "medicine", weight: 3 },
      { text: "تصميم وبناء الأشياء", field: "engineering", weight: 3 },
      { text: "الإبداع والتصميم الفني", field: "design", weight: 3 },
      { text: "إدارة المشاريع والأعمال", field: "business", weight: 3 },
      { text: "العمل في المصانع والإنتاج", field: "industry", weight: 3 },
    ],
  },
  {
    question: "أي من هذه المواد الدراسية تستمتع بها أكثر؟",
    options: [
      { text: "الرياضيات والحاسب الآلي", field: "it", weight: 2 },
      { text: "الأحياء والكيمياء", field: "medicine", weight: 2 },
      { text: "الفيزياء والرياضيات", field: "engineering", weight: 2 },
      { text: "الفنون والتربية الفنية", field: "design", weight: 2 },
      { text: "الاقتصاد والإدارة", field: "business", weight: 2 },
      { text: "العلوم التطبيقية", field: "industry", weight: 2 },
    ],
  },
  {
    question: "كيف تفضل قضاء وقت فراغك؟",
    options: [
      { text: "تعلم لغات برمجة جديدة", field: "it", weight: 2 },
      { text: "قراءة عن الصحة والطب", field: "medicine", weight: 2 },
      { text: "بناء وتصميم نماذج", field: "engineering", weight: 2 },
      { text: "الرسم والتصميم", field: "design", weight: 2 },
      { text: "قراءة كتب الأعمال", field: "business", weight: 2 },
      { text: "العمل اليدوي والتصنيع", field: "industry", weight: 2 },
    ],
  },
  {
    question: "ما هي أقوى مهاراتك؟",
    options: [
      { text: "التفكير المنطقي والتحليلي", field: "it", weight: 3 },
      { text: "التعاطف والصبر", field: "medicine", weight: 3 },
      { text: "حل المشكلات الهندسية", field: "engineering", weight: 3 },
      { text: "الإبداع والخيال", field: "design", weight: 3 },
      { text: "القيادة والتنظيم", field: "business", weight: 3 },
      { text: "الدقة والانضباط", field: "industry", weight: 3 },
    ],
  },
  {
    question: "ما هو بيئة العمل المفضلة لديك؟",
    options: [
      { text: "مكتب مع أجهزة كمبيوتر", field: "it", weight: 2 },
      { text: "مستشفى أو عيادة", field: "medicine", weight: 2 },
      { text: "موقع بناء أو مكتب هندسي", field: "engineering", weight: 2 },
      { text: "استوديو تصميم", field: "design", weight: 2 },
      { text: "مكتب إداري", field: "business", weight: 2 },
      { text: "مصنع أو ورشة", field: "industry", weight: 2 },
    ],
  },
  {
    question: "ما الذي يحفزك أكثر في العمل؟",
    options: [
      { text: "حل التحديات التقنية", field: "it", weight: 3 },
      { text: "مساعدة المرضى", field: "medicine", weight: 3 },
      { text: "بناء مشاريع كبيرة", field: "engineering", weight: 3 },
      { text: "التعبير الإبداعي", field: "design", weight: 3 },
      { text: "تحقيق الأهداف المالية", field: "business", weight: 3 },
      { text: "الإنتاج والكفاءة", field: "industry", weight: 3 },
    ],
  },
  {
    question: "كيف تتعامل مع المشاكل؟",
    options: [
      { text: "أحللها منطقياً وأجد حلول تقنية", field: "it", weight: 2 },
      { text: "أفكر في تأثيرها على الناس", field: "medicine", weight: 2 },
      { text: "أصمم حلول عملية", field: "engineering", weight: 2 },
      { text: "أبحث عن حلول إبداعية", field: "design", weight: 2 },
      { text: "أخطط استراتيجياً", field: "business", weight: 2 },
      { text: "أطبق إجراءات منهجية", field: "industry", weight: 2 },
    ],
  },
  {
    question: "ما هو هدفك المهني الرئيسي؟",
    options: [
      { text: "الابتكار التقني", field: "it", weight: 3 },
      { text: "إنقاذ الأرواح", field: "medicine", weight: 3 },
      { text: "بناء البنية التحتية", field: "engineering", weight: 3 },
      { text: "إنشاء أعمال فنية", field: "design", weight: 3 },
      { text: "قيادة شركة ناجحة", field: "business", weight: 3 },
      { text: "تحسين الإنتاجية", field: "industry", weight: 3 },
    ],
  },
  {
    question: "أي من هذه الأنشطة تجذبك؟",
    options: [
      { text: "تطوير تطبيقات ومواقع", field: "it", weight: 2 },
      { text: "التطوع في المستشفيات", field: "medicine", weight: 2 },
      { text: "زيارة مواقع البناء", field: "engineering", weight: 2 },
      { text: "حضور معارض فنية", field: "design", weight: 2 },
      { text: "حضور مؤتمرات الأعمال", field: "business", weight: 2 },
      { text: "زيارة المصانع", field: "industry", weight: 2 },
    ],
  },
  {
    question: "ما هو أسلوب التعلم المفضل لديك؟",
    options: [
      { text: "التعلم الذاتي عبر الإنترنت", field: "it", weight: 2 },
      { text: "التدريب العملي", field: "medicine", weight: 2 },
      { text: "المشاريع العملية", field: "engineering", weight: 2 },
      { text: "التجربة والممارسة", field: "design", weight: 2 },
      { text: "دراسات الحالة", field: "business", weight: 2 },
      { text: "التدريب الميداني", field: "industry", weight: 2 },
    ],
  },
  {
    question: "ما مدى اهتمامك بالتكنولوجيا؟",
    options: [
      { text: "مهووس بالتكنولوجيا", field: "it", weight: 3 },
      { text: "أستخدمها في المجال الطبي", field: "medicine", weight: 1 },
      { text: "أستخدمها في التصميم", field: "engineering", weight: 2 },
      { text: "أستخدمها للإبداع", field: "design", weight: 2 },
      { text: "أستخدمها للإدارة", field: "business", weight: 1 },
      { text: "أستخدمها في الإنتاج", field: "industry", weight: 2 },
    ],
  },
  {
    question: "كيف تصف شخصيتك؟",
    options: [
      { text: "تحليلي ومنطقي", field: "it", weight: 3 },
      { text: "متعاطف ومهتم بالآخرين", field: "medicine", weight: 3 },
      { text: "عملي ومنظم", field: "engineering", weight: 3 },
      { text: "مبدع وفني", field: "design", weight: 3 },
      { text: "قيادي واجتماعي", field: "business", weight: 3 },
      { text: "منضبط ودقيق", field: "industry", weight: 3 },
    ],
  },
]

// Specializations Data
const specializationsData = {
  it: {
    title: "تقنية المعلومات",
    description: "عالم البرمجة والتطوير التقني يوفر فرصاً لا محدودة للإبداع والابتكار في العصر الرقمي.",
    jobs: ["مطور برمجيات", "مهندس أمن سيبراني", "محلل بيانات", "مهندس ذكاء اصطناعي", "مطور Full Stack"],
    skills: ["لغات البرمجة", "قواعد البيانات", "الحوسبة السحابية", "التفكير المنطقي", "حل المشكلات"],
    salary: "8,000 - 25,000 ريال",
  },
  medicine: {
    title: "الطب والعلوم الصحية",
    description: "مجال إنساني نبيل يهدف إلى رعاية صحة المجتمع وإنقاذ الأرواح.",
    jobs: ["طبيب عام", "طبيب أسنان", "صيدلي", "ممرض", "أخصائي علاج طبيعي"],
    skills: ["المعرفة الطبية", "التعاطف والرحمة", "مهارات التواصل", "الدقة", "العمل تحت الضغط"],
    salary: "10,000 - 35,000 ريال",
  },
  engineering: {
    title: "الهندسة",
    description: "بناء المستقبل من خلال الابتكار والتصميم الهندسي المتقدم.",
    jobs: ["مهندس مدني", "مهندس كهربائي", "مهندس ميكانيكي", "مهندس بترول", "مهندس معماري"],
    skills: ["الرياضيات والفيزياء", "التصميم الهندسي", "برامج CAD", "إدارة المشاريع", "التفكير التحليلي"],
    salary: "7,000 - 30,000 ريال",
  },
  design: {
    title: "التصميم والإبداع",
    description: "التعبير الفني والإبداعي من خلال التصميم البصري والرقمي.",
    jobs: ["مصمم جرافيك", "مصمم UI/UX", "مصمم داخلي", "مصمم رسوم متحركة", "مدير إبداعي"],
    skills: ["برامج Adobe", "الحس الفني", "الإبداع", "نظرية الألوان", "التواصل البصري"],
    salary: "5,000 - 20,000 ريال",
  },
  business: {
    title: "إدارة الأعمال",
    description: "قيادة المشاريع والشركات نحو النجاح والنمو المستدام.",
    jobs: ["مدير أعمال", "محاسب", "مسوق", "مدير موارد بشرية", "محلل مالي"],
    skills: ["القيادة", "التخطيط الاستراتيجي", "التحليل المالي", "التفاوض", "اتخاذ القرارات"],
    salary: "6,000 - 25,000 ريال",
  },
  industry: {
    title: "الصناعة والإنتاج",
    description: "التصنيع والعمليات الإنتاجية التي تدعم الاقتصاد الوطني.",
    jobs: ["مهندس صناعي", "مدير إنتاج", "مدير سلسلة إمداد", "مراقب جودة", "أخصائي سلامة"],
    skills: ["إدارة العمليات", "تحسين الإنتاجية", "معايير الجودة", "السلامة المهنية", "حل المشكلات"],
    salary: "6,000 - 22,000 ريال",
  },
}

// Test State
let currentQuestion = 0
let answers = {}
let scores = {
  it: 0,
  medicine: 0,
  engineering: 0,
  design: 0,
  business: 0,
  industry: 0,
}

// Elements
const welcomeScreen = document.getElementById("welcomeScreen")
const questionsScreen = document.getElementById("questionsScreen")
const resultsScreen = document.getElementById("resultsScreen")
const startTestBtn = document.getElementById("startTestBtn")
const questionTitle = document.getElementById("questionTitle")
const questionOptions = document.getElementById("questionOptions")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
const progressFill = document.getElementById("progressFill")
const currentQuestionSpan = document.getElementById("currentQuestion")
const progressPercent = document.getElementById("progressPercent")
const resultsContent = document.getElementById("resultsContent")
const retakeBtn = document.getElementById("retakeBtn")

// Start Test
startTestBtn.addEventListener("click", () => {
  welcomeScreen.style.display = "none"
  questionsScreen.style.display = "block"
  showQuestion(0)
})

// Show Question
function showQuestion(index) {
  currentQuestion = index
  const question = questions[index]

  questionTitle.textContent = question.question
  questionOptions.innerHTML = ""

  question.options.forEach((option, i) => {
    const button = document.createElement("button")
    button.className = "option-btn"
    button.textContent = option.text

    if (answers[index] === i) {
      button.classList.add("selected")
    }

    button.addEventListener("click", () => {
      document.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.remove("selected")
      })
      button.classList.add("selected")
      answers[index] = i
      nextBtn.disabled = false
    })

    questionOptions.appendChild(button)
  })

  // Update progress
  const progress = ((index + 1) / questions.length) * 100
  progressFill.style.width = progress + "%"
  currentQuestionSpan.textContent = index + 1
  progressPercent.textContent = Math.round(progress) + "%"

  // Update buttons
  prevBtn.style.display = index > 0 ? "block" : "none"
  nextBtn.textContent = index === questions.length - 1 ? "عرض النتيجة" : "التالي"
  nextBtn.disabled = answers[index] === undefined
}

// Previous Button
prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    showQuestion(currentQuestion - 1)
  }
})

// Next Button
nextBtn.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    showQuestion(currentQuestion + 1)
  } else {
    calculateResults()
  }
})

// Calculate Results
function calculateResults() {
  // Reset scores
  scores = {
    it: 0,
    medicine: 0,
    engineering: 0,
    design: 0,
    business: 0,
    industry: 0,
  }

  // Calculate scores based on answers
  questions.forEach((question, index) => {
    const answerIndex = answers[index]
    if (answerIndex !== undefined) {
      const option = question.options[answerIndex]
      scores[option.field] += option.weight
    }
  })

  // Find highest score
  let maxScore = 0
  let recommendedField = "it"

  for (const field in scores) {
    if (scores[field] > maxScore) {
      maxScore = scores[field]
      recommendedField = field
    }
  }

  showResults(recommendedField)
}

// Show Results
function showResults(field) {
  const data = specializationsData[field]

  resultsContent.innerHTML = `
        <div class="result-card">
            <h2>التخصص الموصى به: ${data.title}</h2>
            <p style="font-size: 1.1rem; margin-top: 1rem;">${data.description}</p>
        </div>
        
        <div class="result-section">
            <h3>💼 الوظائف المقترحة</h3>
            <ul class="result-list">
                ${data.jobs.map((job) => `<li>${job}</li>`).join("")}
            </ul>
        </div>
        
        <div class="result-section">
            <h3>🎯 المهارات المطلوبة</h3>
            <ul class="result-list">
                ${data.skills.map((skill) => `<li>${skill}</li>`).join("")}
            </ul>
        </div>
        
        <div class="result-section">
            <h3>💰 متوسط الراتب المتوقع</h3>
            <p style="font-size: 1.3rem; font-weight: 700; color: var(--primary); margin-top: 0.5rem;">
                ${data.salary}
            </p>
        </div>
    `

  questionsScreen.style.display = "none"
  resultsScreen.style.display = "block"

  // Send results via Web3Forms
  sendResults(data.title)
}

// Send Results
async function sendResults(specialization) {
  const data = {
    access_key: "272bf094-41d6-4522-ae50-09fedb67e92f",
    subject: "نتيجة اختبار مهني جديد من موقع مهنتي - تبوك",
    from_name: "موقع مهنتي - تبوك",
    specialization: specialization,
    message: `تم إكمال اختبار مهني جديد. التخصص الموصى به: ${specialization}`,
    date: new Date().toLocaleString("ar-SA"),
  }

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
  } catch (error) {
    console.log("Error sending results:", error)
  }
}

// Retake Test
retakeBtn.addEventListener("click", () => {
  currentQuestion = 0
  answers = {}
  scores = {
    it: 0,
    medicine: 0,
    engineering: 0,
    design: 0,
    business: 0,
    industry: 0,
  }

  resultsScreen.style.display = "none"
  welcomeScreen.style.display = "block"
})
