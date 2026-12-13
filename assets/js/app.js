const foodForm = document.getElementById('foodForm');
const foodContainer = document.getElementById('foodContainer');

const customerNameControl = document.getElementById('customerName');
const foodNameControl = document.getElementById('foodName');
const foodPriceControl = document.getElementById('foodPrice');
const quantityControl = document.getElementById('quantity');
const orderStatusControl = document.getElementById('orderStatus');

const submitBtn = document.getElementById('submitBtn');

let foodArr = JSON.parse(localStorage.getItem('foodArr')) || [];
let update_Id = null;

function saveData() {
    localStorage.setItem('foodArr', JSON.stringify(foodArr));
}


// READ
function createTable(arr) {
    let result = '';

    arr.forEach((food, i) => {
        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${food.customerName}</td>
                <td>${food.foodName}</td>
                <td>${food.foodPrice}</td>
                <td>${food.quantity}</td>
                <td>${food.foodPrice * food.quantity}</td>
                <td>${food.orderStatus}</td>
                <td>
                    <button class="btn btn-primary btn-sm"
                        onclick="onEdit(this)" data-id="${food.id}">Edit</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="onDelete(this)" data-id="${food.id}">Delete</button>
                </td>
            </tr>
        `;
    });

    foodContainer.innerHTML = result;
}

createTable(foodArr);


// CREATE + UPDATE
function onSubmit(e) {
    e.preventDefault();

    let foodObj = {
        customerName: customerNameControl.value,
        foodName: foodNameControl.value,
        foodPrice: foodPriceControl.value,
        quantity: quantityControl.value,
        orderStatus: orderStatusControl.value
    };

    if (update_Id) {
        let index = foodArr.findIndex(food => food.id == update_Id);
        foodArr[index] = { ...foodObj, id: update_Id };

        update_Id = null;
        submitBtn.innerText = 'Add Order';

    } else {
        foodObj.id = Date.now();
        foodArr.push(foodObj);
    }

    saveData();
    createTable(foodArr);
    foodForm.reset();
}


// EDIT
function onEdit(btn) {
    let id = btn.getAttribute('data-id');
    update_Id = id;

    let food = foodArr.find(food => food.id == id);

    customerNameControl.value = food.customerName;
    foodNameControl.value = food.foodName;
    foodPriceControl.value = food.foodPrice;
    quantityControl.value = food.quantity;
    orderStatusControl.value = food.orderStatus;

    submitBtn.innerText = 'Update Order';
}


// DELETE
function onDelete(btn) {
    let id = btn.getAttribute('data-id');

    if (!confirm('Delete this order?')) return;

    let index = foodArr.findIndex(food => food.id == id);

    if (index !== -1) {
        foodArr.splice(index, 1);
        saveData();
        createTable(foodArr);
    }
}

foodForm.addEventListener('submit', onSubmit);