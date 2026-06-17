const inventory = [
{
    name:"Monoblock Chair",
    quantity:48
},
{
    name:"Foldable Table",
    quantity:4
},
{
    name:"Canopy Tent",
    quantity:1
}
];

const table = document.getElementById("itemTable");
const totalItems = document.getElementById("totalItems");

function renderTable(){

    table.innerHTML = "";

    let total = 0;

    inventory.forEach((item,index)=>{

        total += item.quantity;

        table.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.quantity > 0 ? "Available" : "Out of Stock"}</td>

            <td>
                <button
                class="edit-btn"
                onclick="addStock(${index})">
                Add Quantity
                </button>
            </td>
        </tr>
        `;
    });

    totalItems.textContent = total;
}

renderTable();

/* MODAL */

const modal = document.getElementById("modal");
const addBtn = document.getElementById("addBtn");
const closeBtn = document.querySelector(".close");

addBtn.onclick = ()=>{
    modal.style.display = "block";
};

closeBtn.onclick = ()=>{
    modal.style.display = "none";
};

window.onclick = (e)=>{
    if(e.target === modal){
        modal.style.display = "none";
    }
};

document.getElementById("saveBtn")
.addEventListener("click",()=>{

    const itemName =
    document.getElementById("itemSelect").value;

    const qty =
    parseInt(document.getElementById("quantityInput").value);

    if(!qty) return;

    const item = inventory.find(
        i => i.name === itemName
    );

    item.quantity += qty;

    renderTable();

    modal.style.display = "none";

    document.getElementById("quantityInput").value = "";
});

function addStock(index){

    const amount = Number(
        prompt("Enter quantity to add:")
    );

    if(amount > 0){

        inventory[index].quantity += amount;

        renderTable();
    }
}