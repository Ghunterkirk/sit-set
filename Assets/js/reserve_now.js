// STOCK
let stock = {
    chairs:48,
    tables:4,
    tent:1
};

// SAMPLE RESERVED TIMES
let reservations = [
{
date:"2026-06-10",
start:"08:00",
end:"13:00"
}
];

// DOM
const chairs = document.getElementById("chairs");
const tables = document.getElementById("tables");
const tent = document.getElementById("tent");

const seatCover = document.getElementById("seatCover");
const tableCover = document.getElementById("tableCover");

const total = document.getElementById("total");

const chairStock = document.getElementById("chairStock");
const tableStock = document.getElementById("tableStock");
const tentStock = document.getElementById("tentStock");

const reserveBtn = document.getElementById("reserveBtn");

const dateInput = document.getElementById("date");
const scheduleList = document.getElementById("scheduleList");

// TOTAL CALCULATION
function calculateTotal(){

let chairQty = parseInt(chairs.value) || 0;
let tableQty = parseInt(tables.value) || 0;
let tentQty = parseInt(tent.value) || 0;

let totalPrice = 0;

totalPrice += chairQty * 15;
totalPrice += tableQty * 160;
totalPrice += tentQty * 599;

if(seatCover.checked){
totalPrice += chairQty * 12;
}

if(tableCover.checked){
totalPrice += tableQty * 25;
}

total.innerText = totalPrice;

// stock preview
chairStock.innerText = stock.chairs - chairQty;
tableStock.innerText = stock.tables - tableQty;
tentStock.innerText = stock.tent - tentQty;
}

document.querySelectorAll("input")
.forEach(input=>{
input.addEventListener("input", calculateTotal);
});

// DISPLAY UNAVAILABLE TIME
dateInput.addEventListener("change",()=>{

scheduleList.innerHTML = "";

let selectedDate = dateInput.value;

let filtered = reservations.filter(r =>
r.date === selectedDate
);

if(filtered.length === 0){
scheduleList.innerHTML = "<p>No reservation yet.</p>";
return;
}

filtered.forEach(r=>{

scheduleList.innerHTML += `
<div class="schedule-item">
X ${r.start}
</div>
`;

});

});

// CHECK TIME CONFLICT
function hasConflict(date,start,end){

return reservations.some(r =>

r.date === date &&
start < r.end &&
end > r.start

);

}

const modal = document.getElementById("paymentModal");
const closeModal =
document.getElementById("closeModal");

const receiptUpload =
document.getElementById("receiptUpload");

const fileName =
document.getElementById("fileName");

const summary =
document.getElementById("summary");

const confirmBtn =
document.getElementById("confirmBtn");

let pendingReservation = null;

reserveBtn.addEventListener("click",()=>{

let date =
document.getElementById("date").value;

let start =
document.getElementById("startTime").value;


let chairQty =
parseInt(chairs.value)||0;

let tableQty =
parseInt(tables.value)||0;

let tentQty =
parseInt(tent.value)||0;

// VALIDATION

if(!date || !start){
alert("Please select reservation date and time.");
return;
}

if(hasConflict(date,start)){
alert("Time slot unavailable.");
return;
}

if(chairQty > stock.chairs){
alert("Chair stock unavailable");
return;
}

if(tableQty > stock.tables){
alert("Table stock unavailable");
return;
}

if(tentQty > stock.tent){
alert("Tent stock unavailable");
return;
}

// SAVE TEMP DATA

pendingReservation = {
date,
start,
chairs:chairQty,
tables:tableQty,
tent:tentQty,
seatCover:seatCover.checked,
tableCover:tableCover.checked,
total:total.innerText
};

// SUMMARY

summary.innerHTML = `
<p><strong>Name:</strong>
${document.getElementById("name").value}
</p>

<p><strong>Date:</strong>
${date}</p>

<p><strong>Delivery Time:</strong>
${start}</p>

<p><strong>Chairs:</strong>
${chairQty}</p>

<p><strong>Tables:</strong>
${tableQty}</p>

<p><strong>Tent:</strong>
${tentQty}</p>

<p><strong>Seat Cover:</strong>
${seatCover.checked ? "Yes" : "No"}</p>

<p><strong>Table Cover:</strong>
${tableCover.checked ? "Yes" : "No"}</p>

<h2>Total: ₱${total.innerText}</h2>
`;

modal.classList.add("show");

});

// back button

function goHome(){
    window.location.href = "Sit&set.html";
}

// FILE NAME

receiptUpload.addEventListener("change",()=>{

if(receiptUpload.files.length > 0){

fileName.innerText =
receiptUpload.files[0].name;

}

});

// CLOSE MODAL

closeModal.addEventListener("click",()=>{

modal.classList.remove("show");

});

// CONFIRM RESERVATION

confirmBtn.addEventListener("click",()=>{

if(!receiptUpload.files.length){

alert("Please upload receipt.");

return;
}

// SAVE RESERVATION

reservations.push({
date: pendingReservation.date,
start: pendingReservation.start,
end: pendingReservation.end
});

// DEDUCT STOCK

stock.chairs -=
pendingReservation.chairs;

stock.tables -=
pendingReservation.tables;

stock.tent -=
pendingReservation.tent;

// UPDATE UI

calculateTotal();

modal.classList.remove("show");

alert(
"Reservation successfully submitted!"
);

});