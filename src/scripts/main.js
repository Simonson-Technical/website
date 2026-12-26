
emailjs.init({
    publicKey: 'J-6uvg4iNMLgQSjxG',
});

window.onload = function () {
    document.getElementById('contact-form').addEventListener('submit', function (event) {
        event.preventDefault();
        // these IDs from the previous steps
        emailjs.sendForm('service_77g2zaq', 'template_w1h2fbm', this)
            .then(() => {
                console.log('SUCCESS!');
            }, (error) => {
                console.log('FAILED...', error);
            });
        this.reset();
    });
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