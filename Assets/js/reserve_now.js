/* ---------- ITEM TOTAL ---------- */
const totalAmountEl = document.getElementById('totalAmount');

function recalcTotal(){
    let total = 0;
    document.querySelectorAll('.item-card').forEach(card=>{
        const price = parseFloat(card.dataset.price);
        const qty = parseInt(card.querySelector('.qty-input').value || '0',10);
        total += price * qty;
    });
    totalAmountEl.textContent = '₱' + total;
}
document.querySelectorAll('.qty-input').forEach(inp=>{
    inp.addEventListener('input',()=>{
        if(+inp.value < 0) inp.value = 0;
        recalcTotal();
    });
});
recalcTotal();

/* ---------- HELPERS FOR VALIDATION ---------- */
const infoInputs = [
    document.getElementById('fullName'),
    document.getElementById('phone'),
    document.getElementById('address'),
    document.getElementById('venue')
];

function allInfoFilled(){
    return infoInputs.every(i=>i.value.trim() !== '');
}
function hasSelectedDate(){
    return selectedDates.size > 0;
}
function hasItems(){
    let any = false;
    document.querySelectorAll('.qty-input').forEach(inp=>{
        if(parseInt(inp.value || '0',10) > 0) any = true;
    });
    return any;
}




/* ---------- DATE MODAL & CALENDAR ---------- */
const openDateStrip = document.getElementById('openDate');
const dateModal = document.getElementById('dateModal');

openDateStrip.onclick = ()=> {
    if(!allInfoFilled()){
        alert('Please fill in all customer information fields before selecting a date.');
        return;
    }
    dateModal.style.display = 'flex';
    buildCalendar();
    renderSelectedDates();
};

let currentMonth = new Date();
let selectedDates = new Set(); // "YYYY-MM-DD"

const calGrid = document.getElementById('calGrid');
const monthLabel = document.getElementById('monthLabel');

document.getElementById('prevMonth').onclick = ()=>{
    currentMonth.setMonth(currentMonth.getMonth()-1);
    buildCalendar();
};
document.getElementById('nextMonth').onclick = ()=>{
    currentMonth.setMonth(currentMonth.getMonth()+1);
    buildCalendar();
};

function iso(d){ return d.toISOString().split('T')[0]; }
function displayDate(isoStr){
    const d = new Date(isoStr);
    return d.toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});
}

function buildCalendar(){
    calGrid.innerHTML='';
    const y = currentMonth.getFullYear();
    const m = currentMonth.getMonth();
    monthLabel.textContent = currentMonth.toLocaleDateString('en-PH',{month:'long',year:'numeric'});

    const first = new Date(y,m,1);
    const last = new Date(y,m+1,0);
    const startDay = first.getDay();
    const todayIso = iso(new Date());

    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    dayNames.forEach(n=>{
        const el = document.createElement('div');
        el.textContent = n;
        el.className='cal-dayname';
        calGrid.appendChild(el);
    });

    for(let i=0;i<startDay;i++){
        calGrid.appendChild(document.createElement('div'));
    }

    for(let d=1; d<=last.getDate(); d++){
        const dateObj = new Date(y,m,d);
        const id = iso(dateObj);
        const cell = document.createElement('div');
        cell.className='cal-cell';
        cell.textContent=d;

        if(id < todayIso){
            cell.classList.add('disabled');
        }else{
            if(selectedDates.has(id)) cell.classList.add('selected');
            cell.addEventListener('click',()=>{
                if(selectedDates.has(id)) selectedDates.delete(id);
                else selectedDates.add(id);
                buildCalendar();
                renderSelectedDates();
                updateUnavailable();
            });
        }
        calGrid.appendChild(cell);
    }
}

const selectedList = document.getElementById('selectedList');
const dateChips = document.getElementById('dateChips');

function renderSelectedDates(){
    const list = Array.from(selectedDates).sort();
    selectedList.textContent = list.length ? list.map(displayDate).join(', ') : 'None';
    dateChips.innerHTML='';
    list.forEach(d=>{
        const chip = document.createElement('div');
        chip.className='chip';
        chip.textContent = displayDate(d);
        dateChips.appendChild(chip);
    });
}

/* ---------- UNAVAILABLE TIMES (DEMO DATA) ---------- */
const unavailableBox = document.getElementById('unavailableBox');
const unavailableData = {
    "2026-06-03":["09:00","11:00","13:30"],
    "2026-06-04":["10:15","14:00"],
    "2026-06-05":["08:45","12:00","16:15"]
};

function updateUnavailable(){
    const list = Array.from(selectedDates).sort();
    if(!list.length){
        unavailableBox.textContent='Select a reservation date to see unavailable delivery times.';
        return;
    }
    const d = list[0];
    const times = unavailableData[d] || [];
    if(!times.length){
        unavailableBox.textContent='No unavailable times for '+displayDate(d)+'.';
    }else{
        unavailableBox.innerHTML = '<strong>'+displayDate(d)+':</strong> '+
            times.join(', ')+' are already reserved.';
    }
}
updateUnavailable();

document.getElementById('deliveryTime').addEventListener('change',e=>{
    const time = e.target.value;
    const list = Array.from(selectedDates).sort();
    if(!list.length || !time) return;
    const d = list[0];
    const times = unavailableData[d] || [];
    if(times.includes(time)){
        alert('That delivery time is already reserved. Please choose a different time.');
    }
});

/* ---------- SUMMARY MODAL FILL ---------- */
const summaryModal = document.getElementById('summaryModal');
const reserveBtn   = document.getElementById('btnReserve');

reserveBtn.onclick = ()=>{
    // security checks before opening
    if(!allInfoFilled()){
        alert('Please complete all customer information fields first.');
        return;
    }
    if(!hasSelectedDate()){
        alert('Please select at least one reservation date.');
        return;
    }
    if(!hasItems()){
        alert('Please select at least one item before reserving.');
        return;
    }

    const name  = document.getElementById('fullName').value || '(No name)';
    const dates = Array.from(selectedDates).sort();
    const dateText = dates.length ? displayDate(dates[0]) : 'No date selected';

    const opt = document.querySelector('input[name="deliveryOpt"]:checked').value;
    const t   = document.getElementById('deliveryTime').value || 'N/A';

    let chairQty = 0, tableQty = 0, tentQty = 0;
    document.querySelectorAll('.item-card').forEach(card=>{
        const id  = card.dataset.id;
        const qty = parseInt(card.querySelector('.qty-input').value || '0',10);
        if(id==='chair') chairQty = qty;
        if(id==='table') tableQty = qty;
        if(id==='tent')  tentQty  = qty;
    });

    document.getElementById('sName').textContent  = 'Name: ' + name;
    document.getElementById('sDates').textContent = 'Date: ' + dateText;
    document.getElementById('sTime').textContent  = 'Time: ' + (opt==='Pickup' ? 'Pick up - ' + t : t);
    document.getElementById('sChairs').textContent    = 'Chairs: ' + chairQty;
    document.getElementById('sTables').textContent    = 'Tables: ' + tableQty;
    document.getElementById('sTents').textContent     = 'Tent: '   + tentQty;
    document.getElementById('sSeatCover').textContent = 'Seat Cover: No';
    document.getElementById('sTableCover').textContent= 'Table Cover: No';
    document.getElementById('sTotal').textContent     = 'Total: ' + totalAmountEl.textContent;

    summaryModal.style.display='flex';
};

/* ---------- GENERIC MODAL CLOSE ---------- */
document.querySelectorAll('.modal-close').forEach(btn=>{
    btn.addEventListener('click',()=>{
        const id = btn.getAttribute('data-target');
        if(id) document.getElementById(id).style.display='none';
    });
});

document.querySelectorAll('.modal-overlay').forEach(ov=>{
    ov.addEventListener('click',e=>{
        if(e.target===ov) ov.style.display='none';
    });
});