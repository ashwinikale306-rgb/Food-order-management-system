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
function createTable(arr){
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

// DELETE
function onDelete(btn) {

    let getConfirm = confirm('Are you sure you want to delete?');

    if (getConfirm) {

        let delete_ID = btn.getAttribute('data-id');

        let deleteIndex = foodArr.findIndex(
            food => food.id == delete_ID
        );

        if (deleteIndex === -1) return;

        foodArr.splice(deleteIndex,1);

        saveData();

        createTable(foodArr);

        if (update_Id == delete_ID) {
            update_Id = null;
            foodForm.reset();
            submitBtn.innerText = 'Add Order';
        }
    }
}







