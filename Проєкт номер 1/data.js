const infoArray = [
    "«Комп’ютер — це втілення логіки, але його створила людська фантазія.»",
    "«Не бійся помилок у коді — бійся їх не шукати.»",
    "«Технології розвиваються, але мудрість залишається справою людини.»",
    "«Штучний інтелект не замінить людину, яка мислить творчо.»",
    "«Комп’ютер робить те, що ти кажеш, а не те, що ти мав на увазі.»",
    "«Найкращий код — це той, який можна прочитати, а не лише виконати.»",
    "«Інновації народжуються там, де є цікавість і помилка.»",
    "«Кожен байт несе в собі працю тисячі думок.»",
    "«Навіть найрозумніша машина потребує людської ідеї.»",
    "«Технології — лише інструмент. Головне — як ним користуватись.»",
    "«Комп’ютер може рахувати, але тільки людина може розуміти сенс.»",
    "«Кожен програміст починав з помилки — і це найкраща освіта.»",
    "«Машини роблять роботу, люди — відкриття.»",
    "«Найскладніша програма починається з одного рядка коду.»",
    "«Технології — це продовження людського розуму.»"
];

window.addEventListener("DOMContentLoaded", () => {
    const info = document.getElementById("infoOfDay");
    info.textContent = infoArray[Math.floor(Math.random() * infoArray.length)];
});

function enlarge(img) { img.style.transform = "scale(1.2)"; }
function shrink(img) { img.style.transform = "scale(1)"; }




function processSurvey() {
    const form = document.getElementById('surveyForm');
    const firstName = form.first_name.value.trim();
    const lastName  = form.last_name.value.trim();
    const email     = form.email.value.trim();

    if (!firstName || !lastName || !email) {
        alert("Будь ласка, заповніть всі обов’язкові поля (ім’я, прізвище, email).");
        return;
    }

    const source = form.source.value;

    const checkedStep = [];
    form.querySelectorAll("input[name='step']:checked").forEach(cb => {
        checkedStep.push(cb.value);
    });
    if (checkedStep.length === 0) {
        alert("Будь ласка, оберіть хоча б один Етап.");
        return;
    }

    let result = `Ім'я: ${firstName} ${lastName}\n`;
    result += `Email: ${email}\n`;
    result += `Джерело: ${source}\n`;
    result += `Улюблені етапи: ${checkedStep.join(',')}\n`;

    document.getElementById('messageForm').results.value = result;
}

function sendMail() {
    const text = document.getElementById('messageForm').results.value.trim();
    if (!text) {
        alert("Поле повідомлення порожнє.");
        return;
    }

    const gmailLink = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent("solovianolmy@kntu.kr.ua") +
        "&su=" + encodeURIComponent("Результати опитування") +
        "&body=" + encodeURIComponent(text);

    window.open(gmailLink);
}

function goToPage(url) {
    if (url) location.href = url;
}
