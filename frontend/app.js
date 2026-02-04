function register(){
  let email = document.getElementById("email").value;
  let name = document.getElementById("name").value;
  let contact = document.getElementById("contact").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmpassword").value;
  if(password !== confirmPassword){
    alert("Passwords do not match!");
    return;
  }
  


    localStorage.setItem("email", email);
    localStorage.setItem("name", name);
    localStorage.setItem("contact", contact);
  localStorage.setItem("password", password);
  localStorage.setItem("confirmpassword", confirmPassword);

  window.location.href = "login.html";
}

function login(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let storedemail = localStorage.getItem("email");
  let storedPassword = localStorage.getItem("password");

  if(email === storedemail && password === storedPassword){
    alert("Login successful!");
    setTimeout(function() {
      window.location.href = "dashboard.html";
    }, 500);
  } else {
    alert("Invalid email or password.");

  }
}
function logout(){
  let result=confirm("OK");
  if(result==true){
    alert("Logged out successfully");
    localStorage.clear();
    window.location.href = "login.html";
  }
  
}
function showSection(sectionId){
  let sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.style.display = 'none';
  });
  document.getElementById(sectionId).style.display = 'block';
}

function addTodo(){
  let todoInput = document.getElementById("todoInput");
  let todoList = document.getElementById("todoList");
  let todoText = todoInput.value.trim();
  if(todoText === ""){
    alert("Please enter a todo item.");
    return;
  }
  let ul=document.createElement("ul");
  let li = document.createElement("li");
  ul.appendChild(li);
  li.textContent = todoText;
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete"; 
  deleteBtn.onclick = function(){
    todoList.removeChild(li);
  };
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
  todoInput.value = "";
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = function(){
    let newTodoText = prompt("Edit todo item:", todoText);
    if(newTodoText !== null && newTodoText.trim() !== ""){
      li.textContent = newTodoText;
    }
  };
  li.appendChild(editBtn);
  todoList.appendChild(li);
  todoInput.value = "";
}