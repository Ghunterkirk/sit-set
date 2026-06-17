

const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");

function renderTable(data){

tableBody.innerHTML="";

data.forEach(payment=>{

tableBody.innerHTML += `
<tr>
<td>${payment.invoice}</td>
<td>${payment.customer}</td>
<td>${payment.reservation}</td>
<td>${payment.amount}</td>
<td>${payment.method}</td>
<td>${payment.status}</td>
<td>${payment.date}</td>
<td>
<button onclick="viewReceipt('${payment.invoice}')">
View
</button>
</td>
</tr>
`;

});

}

renderTable(payments);

searchInput.addEventListener("keyup",()=>{

const value = searchInput.value.toLowerCase();

const filtered = payments.filter(payment =>
payment.customer.toLowerCase().includes(value)
);

renderTable(filtered);

});

const modal = document.getElementById("receiptModal");
const receiptDetails = document.getElementById("receiptDetails");
const closeModal = document.getElementById("closeModal");

function viewReceipt(invoice){

const payment = payments.find(
p=>p.invoice===invoice
);

receiptDetails.innerHTML = `
<hr><br>

<p><strong>Invoice:</strong> ${payment.invoice}</p>
<p><strong>Customer:</strong> ${payment.customer}</p>
<p><strong>Reservation:</strong> ${payment.reservation}</p>
<p><strong>Amount:</strong> ${payment.amount}</p>
<p><strong>Payment Method:</strong> ${payment.method}</p>
<p><strong>Reference:</strong> ${payment.reference}</p>
<p><strong>Status:</strong> ${payment.status}</p>
<p><strong>Date:</strong> ${payment.date}</p>

<br><hr>
`;

modal.style.display="block";

}

closeModal.onclick = ()=>{
modal.style.display="none";
};

window.onclick = (e)=>{
if(e.target===modal){
modal.style.display="none";
}
};