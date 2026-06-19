document.addEventListener('DOMContentLoaded', () => {
    const totalPriceElement = document.getElementById('total-price');
    let total = 0;

    document.querySelectorAll('.panier-card').forEach(card => {
        const price = parseInt(card.getAttribute('data-price'));
        const qtyElement = card.querySelector('.qty');
        const plusBtn = card.querySelector('.plus');
        const minusBtn = card.querySelector('.minus');

        plusBtn.addEventListener('click', () => {
            let qty = parseInt(qtyElement.innerText);
            qty++;
            qtyElement.innerText = qty;
            total += price;
            updateDisplay();
        });

        minusBtn.addEventListener('click', () => {
            let qty = parseInt(qtyElement.innerText);
            if (qty > 0) {
                qty--;
                qtyElement.innerText = qty;
                total -= price;
                updateDisplay();
            }
        });
    });

    function updateDisplay() {
        totalPriceElement.innerText = total;
        // Animation de lueur jaune sur le total pour le "choix intelligent"
        totalPriceElement.style.textShadow = "0 0 10px #f1c40f";
        setTimeout(() => { totalPriceElement.style.textShadow = "none"; }, 300);
    }
});