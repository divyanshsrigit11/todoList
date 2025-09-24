const task = document.querySelector("#task");
const items = document.querySelector("#list-items");

function addTask () {
    if(task.value == "") {
        window.alert("Cannot add empty task");
        return;
    }

    let newItem = document.createElement("li");

    newItem.innerHTML = `<p>${task.value}</p> <button class="delete-btn"><i class="fa-solid fa-trash" style="color: #aaaaaa;"></i></button>`;
    items.appendChild(newItem);
    task.value = "";
    document.querySelector('.text-center button').style.visibility = "visible";
    newItem.querySelector(".delete-btn").addEventListener('click', ()=> {
        newItem.remove();
        if(items.children.length == 0) {
            document.querySelector('.text-center button').style.visibility = "hidden";
        }
    })
}

function clearAll() {
    document.querySelector("#list-items").innerHTML = "";
    document.querySelector('.text-center button').style.visibility = "hidden";
}

// hide ckear btn 
