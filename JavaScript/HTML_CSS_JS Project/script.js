function validateForm(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if(name == "" || email == "" || phone == ""){
        alert(" All the fields are required!");
        return false;
    }

    alert(" Registration Successful!");
    return true;
}

//to add tasks to table
function addTasks(){

    let task = document.getElementById("taskInput").value;

    if(task ==""){
        alert("Please Enter a Task!");
    }

    let table = document.getElementById("task-table");
    let row = table.insertRow();
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    row.onclick = function(){
        cell2.innerHTML ="Completed";
        row.style.background="Pink";
    }

    cell1.innerHTML = task;
    cell2.innerHTML = "Pending";


}