
// حرکت نرم به بخش‌های سایت
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// نمایش کارت‌ها هنگام ورود به صفحه
const cards = document.querySelectorAll(
    '.service-card, .portfolio-card'
);

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    cards.forEach(card => observer.observe(card));
} else {
    cards.forEach(card => card.classList.add('visible'));
}

// سال خودکار در فوتر
const footerText = document.querySelector('footer small');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Noor Alhuda - All Rights Reserved`;
}

console.log('Noor Alhuda Website Loaded Successfully');



const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const type = document.getElementById("projectType").value;
        const details = document.getElementById("projectDetails").value.trim();

        if (!name || !email || !type || !details) {
            alert("لطفاً تمام قسمت‌ها را تکمیل کنید.");
            return;
        }

        const message =
`سلام، درخواست طراحی سایت دارم.

نام مشتری: ${name}
ایمیل: ${email}
نوع پروژه: ${type}

توضیحات:
${details}

ارسال از سایت نورالهدی`;

        const whatsappNumber = "989363526501";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        
      const successMessage = document.getElementById("formMessage");
successMessage.classList.add("show");
successMessage.style.display = "block";

        window.open(whatsappURL, "_blank");
    });
}

// منوی شیشه‌ای انتخاب نوع پروژه
const selectTrigger = document.getElementById("selectTrigger");
const selectOptions = document.getElementById("selectOptions");
const selectedText = document.getElementById("selectedText");
const projectType = document.getElementById("projectType");

selectTrigger.addEventListener("click", () => {
    selectOptions.classList.toggle("show");
    selectTrigger.classList.toggle("active");
});

selectOptions.querySelectorAll("button").forEach(option => {
    option.addEventListener("click", () => {
        const value = option.dataset.value;

        projectType.value = value;
        selectedText.textContent = value;

        selectOptions.querySelectorAll("button").forEach(btn => {
            btn.classList.remove("selected");
        });

        option.classList.add("selected");

        selectOptions.classList.remove("show");
        selectTrigger.classList.remove("active");
    });
});

// بستن منو با کلیک بیرون از آن
document.addEventListener("click", (event) => {
    if (!event.target.closest(".custom-select")) {
        selectOptions.classList.remove("show");
        selectTrigger.classList.remove("active");
    }
});
