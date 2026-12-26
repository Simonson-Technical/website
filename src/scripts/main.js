const MIN_SECONDS = 5;
const MAX_SECONDS = 300;

const form = document.getElementById('contact-form');
const tsField = document.getElementById("_ts");

tsField.value = Date.now();

emailjs.init({
    publicKey: 'J-6uvg4iNMLgQSjxG',
    limitRate: {
        id: 'contact-form',
        throttle: 120000,
    },
});

window.onload = function () {
    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        if (form.website.value.trim() !== '') {
            showStatus('Message sent!');
            form.reset();
            tsField.value = Date.now();
            return;
        }

        const elapsed = (Date.now() - parseInt(tsField.value)) / 1000;
        if (elapsed < MIN_SECONDS) {
            showStatus('Message sent!');
            form.reset();
            tsField.value = Date.now();
            return;
        }

        try {
            await emailjs.sendForm('service_77g2zaq', 'template_w1h2fbm', form);
            showStatus('Message sent!');
            form.reset();
            tsField.value = Date.now();
        } catch (err) {
            console.error('EmailJS error:', err);
            showStatus('Something went wrong. Please try again.', false);
        }
    });
}

function showStatus(msg, ok = true) {
    const el = document.getElementById("form-status");
    el.textContent = msg;
    el.setAttribute(ok ? 'data-ok' : 'data-error', '');
}

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("phone");
    if (!input) return;

    input.addEventListener("input", function () {
        let d = this.value.replace(/\D/g, "").slice(0, 10);

        if (d.length === 0) {
            this.value = "";
        } else if (d.length < 4) {
            this.value = d;
        } else if (d.length < 7) {
            this.value = `(${d.slice(0, 3)}) ${d.slice(3)}`;
        } else {
            this.value = `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
        }
    });

    input.addEventListener("keydown", function (e) {
        if (["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) return;
        if (e.key.length === 1 && /\d/.test(e.key)) return;
        e.preventDefault();
    });
});    