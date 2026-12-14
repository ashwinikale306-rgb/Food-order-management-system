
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


// SAVE DATA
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
                        onclick="onEdit(this)" 
                        data-id="${food.id}">Edit</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="onDelete(this)" 
                        data-id="${food.id}">Delete</button>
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
        customerName: customerNameControl.value.trim(),
        foodName: foodNameControl.value.trim(),
        foodPrice: Number(foodPriceControl.value),
        quantity: Number(quantityControl.value),
        orderStatus: orderStatusControl.value
    };

    if (update_Id !== null) {

        let index = foodArr.findIndex(
            food => String(food.id) === String(update_Id)
        );

        if (index === -1) {
            alert("Order not found!");
            return;
        }

        foodArr[index] = {
            ...foodArr[index],
            ...foodObj
        };

    } else {

        foodObj.id = Date.now();
        foodArr.push(foodObj);

    }

    saveData();
    createTable(foodArr);

    foodForm.reset();

    update_Id = null;
    submitBtn.innerText = 'Add Order';
}


// EDIT
function onEdit(button) {

    const id = button.getAttribute('data-id');

    const food = foodArr.find(
        item => String(item.id) === String(id)
    );

    if (!food) {
        alert("Order not found!");
        return;
    }

    customerNameControl.value = food.customerName;
    foodNameControl.value = food.foodName;
    foodPriceControl.value = food.foodPrice;
    quantityControl.value = food.quantity;
    orderStatusControl.value = food.orderStatus;

    update_Id = food.id;

    submitBtn.innerText = 'Update Order';
}


// DELETE
function onDelete(button) {

    let id = button.getAttribute('data-id');

    if (!confirm('Delete this order?')) {
        return;
    }

    let index = foodArr.findIndex(
        food => String(food.id) === String(id)
    );

    if (index !== -1) {

        foodArr.splice(index, 1);

        saveData();
        createTable(foodArr);
    }
}


// FORM EVENT
foodForm.addEventListener('submit', onSubmit);
