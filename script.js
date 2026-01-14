var input = document.querySelector(".input");
var btn = document.getElementById("btn");
var taskList = document.querySelector(".taskList");

btn.addEventListener('click', function(){
    var hilal = input.value;
    if(hilal === ""){
        alert("Please insert some text");
    }

    var li = document.createElement("li");  //<li>Hanif<button>cross</button></li>
    li.innerHTML = hilal;
    var crossBtn = document.createElement("button");
    crossBtn.innerHTML = "remove";
    li.appendChild(crossBtn);
    li.addEventListener('click', function(){
        li.classList.toggle('completed');               //<li ></li>
    })
    crossBtn.addEventListener('click', function(){
        li.remove();
    })
    taskList.appendChild(li);
    input.value = "";

});

