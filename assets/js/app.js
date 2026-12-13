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

//create 

function onSubmit(e) {
     e.preventDefault();

    // Get input values and create object
    let foodObj = {
        customerName: customerNameControl.value,
        foodName: foodNameControl.value,
        foodPrice: Number(foodPriceControl.value),
        quantity: Number(quantityControl.value),
        orderStatus: orderStatusControl.value
    };

    foodArr.push(foodObj);

    createTable(foodArr);
      foodForm.reset();
}


foodForm.addEventListener('submit', onSubmit);