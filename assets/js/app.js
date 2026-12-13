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


// UPDATE - EDIT FOOD ORDER

function onEdit(button) {

    // Get selected order ID
    const id = button.getAttribute('data-id');

    // Find selected order
    const food = foodArr.find(item => String(item.id) === String(id));

    if (!food) {
        alert("Order not found!");
        return;
    }

    // Fill form with existing order details
    customerNameControl.value = food.customerName;
    foodNameControl.value = food.foodName;
    foodPriceControl.value = food.foodPrice;
    quantityControl.value = food.quantity;
    orderStatusControl.value = food.orderStatus;

    // Store ID of order being edited
    update_Id = food.id;

    // Change button text
    submitBtn.textContent = "Update Order";
}


// SAVE UPDATED ORDER

foodForm.addEventListener('submit', function (e) {

    // Run this code only when editing an existing order
    if (update_Id === null) {
        return;
    }

    e.preventDefault();

    // Find order index
    const index = foodArr.findIndex(
        item => String(item.id) === String(update_Id)
    );

    if (index === -1) {
        alert("Order not found!");
        return;
    }

    // Update order details
    foodArr[index] = {
        ...foodArr[index],
        customerName: customerNameControl.value.trim(),
        foodName: foodNameControl.value.trim(),
        foodPrice: Number(foodPriceControl.value),
        quantity: Number(quantityControl.value),
        orderStatus: orderStatusControl.value
    };

    // Save updated data in localStorage
    saveData();

    // Display updated table
    createTable(foodArr);

    // Reset form
    foodForm.reset();

    // Clear update ID
    update_Id = null;

    // Restore original button text
    submitBtn.textContent = "Add Order";

    alert("Order updated successfully!");
});
