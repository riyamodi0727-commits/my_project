let total = 0;

document.getElementById('expense-form').onsubmit = function (e){e.preventDefault();
 
    list.innerHTML += `<li><span>${title.value}</span><span>₹${amount.value}</span></li>`;
    total = total + Number(amount.value);
    totalEl.innerText = total;

    this.reset();
};