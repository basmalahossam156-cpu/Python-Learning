// بيانات الفصول والدروس

const chapters = [

  {
    title: "مقدمة في البرمجة الشيئية",
    lessons: [
      "مفهوم البرمجة الشيئية",
      "مميزات البرمجة الشيئية"
    ]
  },

  {
    title: "الكلاسات والكائنات",
    lessons: [
      "إنشاء الأصناف Classes",
      "إنشاء الكائنات Objects",
      "الخصائص والدوال"
    ]
  },

  {
    title: "التغليف وحماية البيانات",
    lessons: [
      "مفهوم التغليف",
      "محددات الوصول"
    ]
  },

  {
    title: "الوراثة",
    lessons: [
      "مفهوم الوراثة",
      "أنواع الوراثة"
    ]
  },

  {
    title: "تعدد الأشكال",
    lessons: [
      "مفهوم تعدد الأشكال",
      "إعادة تعريف الدوال"
    ]
  },

  {
    title: "التجريد والواجهات",
    lessons: [
      "مفهوم التجريد",
      "الأصناف المجردة"
    ]
  },

  {
    title: "العلاقات بين الأصناف",
    lessons: [
      "العلاقات بين الكائنات",
      "مخططات UML"
    ]
  },

  {
    title: "معالجة الاستثناءات",
    lessons: [
      "مفهوم الاستثناءات",
      "معالجة الأخطاء"
    ]
  },

  {
    title: "مبادئ تصميم البرامج",
    lessons: [
      "مبادئ SOLID",
      "جودة تصميم البرمجيات"
    ]
  },

  {
    title: "أنماط التصميم",
    lessons: [
      "مفهوم أنماط التصميم",
      "أمثلة على أنماط التصميم"
    ]
  },

  {
    title: "التطبيقات والمشروعات",
    lessons: [
      "تخطيط مشروع برمجي",
      "تنفيذ مشروع تطبيقي"
    ]
  },

  {
    title: "التدريبات العملية",
    lessons: [
      "تدريبات معملية",
      "تطبيقات عملية"
    ]
  },

  {
    title: "المراجعة والاختبارات",
    lessons: [
      "مراجعة عامة",
      "نماذج اختبارات"
    ]
  }

];


// تجميع الدروس

function lessonListLength(data, ci, li) {
  let n = li;

  for (let i = 0; i < ci; i++) {
    n += data[i].lessons.length;
  }

  return n;
}

const lessonList = chapters.flatMap((chapter, ci) =>
  chapter.lessons.map((title, li) => ({
    title,
    chapter: chapter.title,
    chapterIndex: ci,
    index: lessonListLength(chapters, ci, li)
  }))
);


// شروحات الدروس

const explanations = {

  "مفهوم البرمجة الشيئية": `
    <p>
    البرمجة الشيئية (Object-Oriented Programming)
    أسلوب لتنظيم البرامج من خلال إنشاء أصناف (Classes)
    وكائنات (Objects).
    </p>

    <p>
    الصنف هو قالب يحدد البيانات والوظائف التي يمكن أن
    يمتلكها الكائن، أما الكائن فهو نسخة فعلية يتم إنشاؤها
    من هذا الصنف.
    </p>

    <p>
    تُستخدم البرمجة الشيئية في بناء تطبيقات كبيرة ومنظمة،
    وتسهل صيانة الكود وإعادة استخدامه.
    </p>
  `,

  "إنشاء الأصناف Classes": `
    <p>
    الصنف (Class) هو قالب نستخدمه لتحديد الخصائص
    والوظائف المشتركة بين مجموعة من الكائنات.
    </p>

    <p>
    نكتب تعريف الصنف في Python باستخدام الكلمة class.
    ويمكن أن يحتوي الصنف على خصائص تخزن البيانات،
    ودوال تحدد السلوك أو العمليات.
    </p>
  `,

  "إنشاء الكائنات Objects": `
    <p>
    الكائن (Object) هو نسخة يتم إنشاؤها من الصنف.
    </p>

    <p>
    بعد تعريف الصنف يمكننا إنشاء أكثر من كائن،
    وقد يمتلك كل كائن قيمًا مختلفة لخصائصه.
    </p>
  `

};


// أمثلة الأكواد

const examples = {

  "مفهوم البرمجة الشيئية": {

    desc: "مثال بسيط لإنشاء صنف يمثل طالبًا ثم إنشاء كائن منه.",

    code: `class Student:
    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
print(student1.name)`
  },

  "إنشاء الأصناف Classes": {

    desc: "إنشاء صنف بسيط يحتوي على خاصية ودالة.",

    code: `class Car:
    def __init__(self, color):
        self.color = color

    def start(self):
        print("The car is starting")

my_car = Car("Blue")
my_car.start()`
  },

  "إنشاء الكائنات Objects": {

    desc: "إنشاء كائنين من الصنف نفسه.",

    code: `class Animal:
    def speak(self):
        print("Hello!")

cat = Animal()
dog = Animal()

cat.speak()`
  }

};


// متغيرات الموقع

let currentLesson = 0;

let pyodideInstance = null;

let pyodideLoading = null;

let completedLessons = new Set(
  JSON.parse(
    localStorage.getItem("pythonCompletedLessons") || "[]"
  )
);


// التنقل بين الصفحات

function showPage(id) {

  document.querySelectorAll(".page").forEach(page => {

    page.classList.toggle(
      "active",
      page.id === id
    );

  });

  document.querySelectorAll(".nav-link").forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.page === id
    );

  });

  document
    .getElementById("mainNav")
    .classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


document.addEventListener("click", event => {

  const button = event.target.closest("[data-page]");

  if (button) {

    event.preventDefault();

    showPage(button.dataset.page);

  }

});


// قائمة الهاتف

document
  .getElementById("menuToggle")
  .addEventListener("click", () => {

    document
      .getElementById("mainNav")
      .classList.toggle("open");

  });


// عرض الفصول

function renderChapters() {

  const grid = document.getElementById("chapterGrid");

  grid.innerHTML = chapters.map((chapter, index) => `

    <button class="chapter-card" data-chapter="${index}">

      <span class="chapter-num">
        ${index + 1}
      </span>

      <span>

        <h3>${chapter.title}</h3>

        <p>
          ${chapter.lessons.length} دروس تعليمية ←
        </p>

      </span>

    </button>

  `).join("");


  grid.querySelectorAll("[data-chapter]").forEach(card => {

    card.addEventListener("click", () => {

      const chapterIndex = Number(card.dataset.chapter);

      const firstLesson = lessonList.findIndex(
        lesson => lesson.chapterIndex === chapterIndex
      );

      openLesson(firstLesson);

    });

  });

}


// فتح الدرس

function openLesson(index) {

  currentLesson = Math.max(
    0,
    Math.min(index, lessonList.length - 1)
  );

  const lesson = lessonList[currentLesson];

  document.getElementById("lessonTitle").textContent =
    lesson.title;

  document.getElementById("lessonCrumb").textContent =
    lesson.title;

  document.getElementById("lessonNumber").textContent =
    `${lesson.chapter} • الدرس ${currentLesson + 1}`;


  document.getElementById("lessonExplanation").innerHTML =
    explanations[lesson.title] ||

    `<p>
      في هذا الدرس سنتعرف على
      <strong>${lesson.title}</strong>،
      ونتناول فكرته الأساسية وأهميته وكيفية استخدامه
      في البرمجة باستخدام Python.
    </p>

    <p>
      اقرأ المفاهيم بعناية، ثم انتقل إلى المثال العملي
      وجرّب تعديل الكود بنفسك.
    </p>`;


  const example = examples[lesson.title] || {

    desc: "جرّب المثال التالي، ثم عدّل القيم ولاحظ نتيجة التنفيذ.",

    code: `# اكتب كود Python هنا
print("Hello, Python!")`

  };


  document.getElementById("exampleDescription").textContent =
    example.desc;

  document.getElementById("exampleCode").textContent =
    example.code;

  document.getElementById("codeEditor").value =
    example.code;

  document.getElementById("output").textContent =
    "ستظهر نتيجة الكود هنا...";

  document.getElementById("runStatus").textContent =
    "في انتظار التشغيل";


  document.getElementById("prevLesson").disabled =
    currentLesson === 0;


  document.getElementById("nextLesson").textContent =
    currentLesson === lessonList.length - 1
      ? "إنهاء الدروس ←"
      : "الدرس التالي ←";


  const percentage = Math.round(
    completedLessons.size / lessonList.length * 100
  );

  document.getElementById("progressBar").style.width =
    percentage + "%";

  document.getElementById("progressText").textContent =
    percentage + "% مكتمل";


  showPage("lesson");

}


// الدرس السابق

document
  .getElementById("prevLesson")
  .addEventListener("click", () => {

    openLesson(currentLesson - 1);

  });


// الدرس التالي

document
  .getElementById("nextLesson")
  .addEventListener("click", () => {

    completedLessons.add(currentLesson);

    localStorage.setItem(
      "pythonCompletedLessons",
      JSON.stringify([...completedLessons])
    );

    if (currentLesson === lessonList.length - 1) {

      showPage("quiz");

    } else {

      openLesson(currentLesson + 1);

    }

  });


// مسح الكود

document
  .getElementById("clearCode")
  .addEventListener("click", () => {

    document.getElementById("codeEditor").value = "";

  });


// إعادة المثال

document
  .getElementById("resetCode")
  .addEventListener("click", () => {

    document.getElementById("codeEditor").value =
      document.getElementById("exampleCode").textContent;

  });


// نسخ الكود

document
  .getElementById("copyCode")
  .addEventListener("click", async () => {

    const code =
      document.getElementById("codeEditor").value;

    try {

      await navigator.clipboard.writeText(code);

      document.getElementById("runStatus").textContent =
        "تم نسخ الكود";

    } catch {

      document.getElementById("runStatus").textContent =
        "تعذر النسخ من المتصفح";

    }

  });


// تحميل بيئة Python

async function getPyodide() {

  if (pyodideInstance) {
    return pyodideInstance;
  }

  if (!pyodideLoading) {
    pyodideLoading = loadPyodide();
  }

  pyodideInstance = await pyodideLoading;

  return pyodideInstance;

}


// تشغيل كود Python

document
  .getElementById("runCode")
  .addEventListener("click", async () => {

    const output = document.getElementById("output");

    const status = document.getElementById("runStatus");

    const button = document.getElementById("runCode");

    button.disabled = true;

    status.textContent = "جارٍ تجهيز بيئة Python...";

    output.textContent = "جارٍ تشغيل الكود...";


    try {

      const py = await getPyodide();

      py.setStdout({

        batched: text => {

          output.textContent += text + "\n";

        }

      });

      py.setStderr({

        batched: text => {

          output.textContent += "خطأ: " + text + "\n";

        }

      });


      output.textContent = "";

      await py.runPythonAsync(
        document.getElementById("codeEditor").value
      );


      if (!output.textContent.trim()) {

        output.textContent =
          "تم تنفيذ الكود بنجاح، لكن لم يتم طباعة أي نتيجة.";

      }

      status.textContent = "اكتمل التشغيل ✓";

    }

    catch (error) {

      output.textContent = String(error);

      status.textContent = "حدث خطأ أثناء التشغيل";

    }

    finally {

      button.disabled = false;

    }

  });


// أسئلة الاختبار

const questions = [

  {
    q: "ما المقصود بالصنف (Class) في البرمجة الشيئية؟",

    a: [
      "قالب لإنشاء الكائنات",
      "نوع من الأخطاء",
      "أمر لطباعة النصوص",
      "ملف لحفظ الصور"
    ],

    correct: 0
  },

  {
    q: "ما الكلمة المستخدمة لتعريف صنف في Python؟",

    a: [
      "function",
      "class",
      "object",
      "print"
    ],

    correct: 1
  },

  {
    q: "الكائن (Object) هو نسخة من الصنف.",

    a: [
      "صح",
      "خطأ"
    ],

    correct: 0
  },

  {
    q: "أي دالة تُستخدم غالبًا لتهيئة الكائن عند إنشائه؟",

    a: [
      "start()",
      "print()",
      "__init__()",
      "run()"
    ],

    correct: 2
  },

  {
    q: "هل يمكن إنشاء أكثر من كائن من الصنف نفسه؟",

    a: [
      "صح",
      "خطأ"
    ],

    correct: 0
  }

];


// عرض الاختبار

function renderQuiz() {

  document.getElementById("quizQuestions").innerHTML =

    questions.map((question, index) => `

      <div class="question">

        <h3>
          ${index + 1}. ${question.q}
        </h3>

        ${question.a.map((answer, answerIndex) => `

          <label class="answer">

            <input
              type="radio"
              name="q${index}"
              value="${answerIndex}"
            >

            ${answer}

          </label>

        `).join("")}

      </div>

    `).join("");


  document.getElementById("quizProgress").style.width = "0%";


  document.querySelectorAll("#quizForm input").forEach(input => {

    input.addEventListener("change", () => {

      const answered = new Set(

        [...document.querySelectorAll("#quizForm input:checked")]

          .map(input => input.name)

      ).size;


      document.getElementById("quizProgress").style.width =
        (answered / questions.length * 100) + "%";

    });

  });

}


// تصحيح الاختبار

document
  .getElementById("quizForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    let score = 0;


    questions.forEach((question, index) => {

      const selected = document.querySelector(
        `input[name="q${index}"]:checked`
      );

      if (
        selected &&
        Number(selected.value) === question.correct
      ) {

        score++;

      }

    });


    const result = document.getElementById("quizResult");

    result.classList.remove("hidden");


    result.innerHTML = `

      <h2>
        نتيجتك: ${score} من ${questions.length}
      </h2>

      <p>
        ${
          score === questions.length
            ? "ممتاز! إجاباتك كلها صحيحة 🎉"
            : score >= 3
              ? "أحسنت! استمر في المراجعة والتدريب."
              : "لا تقلق، راجع الدروس وحاول مرة أخرى."
        }
      </p>

      <button
        type="button"
        class="btn btn-yellow"
        id="finishQuiz"
      >
        عرض صفحة الشكر
      </button>

    `;


    document
      .getElementById("finishQuiz")
      .addEventListener("click", () => {

        showPage("thanks");

      });


    result.scrollIntoView({
      behavior: "smooth"
    });

  });


// تشغيل الموقع

renderChapters();

renderQuiz();