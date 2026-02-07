function copyCode() {
    const code = document.getElementById('promo-code').innerText;
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.querySelector('.copy-btn');
        const oldText = btn.innerText;
        btn.innerText = "복사 완료!";
        setTimeout(() => {
            btn.innerText = oldText;
        }, 2000);
    });
}
function toggleAccordion() {
    const container = document.querySelector('.accordion-container');
    const content = document.getElementById('accordionContent');
    
    container.classList.toggle('active');
    
    if (container.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + "px";
    } else {
        content.style.maxHeight = "0px";
    }
}

// Функцию копирования оставь ниже без изменений
function copyCode() {
    const code = document.getElementById('promo-code').innerText;
    navigator.clipboard.writeText(code).then(() => {
        alert("복사 완료: " + code);
    });
}