// Task 1 Start
let heading = document.getElementById("heading");
// heading.innerText = "Welcome to javascrit Dom"      // Uncomment this so it will change the inner text of the heading
// Task 1 End



// Task 2 start
let para = document.getElementById("para")
let paraBTn = document.getElementById("paraBtn");

function paraBtn() {
    para.innerText = "Paragraph Tect Changed";
}
// Task 2 End


//Task 3 Start
let changeBgBtn = document.getElementById("changeBgBtn");

function chgBgColor() {
    document.body.style.backgroundColor = "lightblue";
}
//Task 3 End

//Task 4 Start
let alertBTN = document.getElementById("alertBtn")
function alrtBtn() {
    alert("Dom is Working");
}
//Task 4 End

//Task 5 Start
let inputField = document.getElementById("inputF");
let inputBtn = document.getElementById("inputBtn");
let inputpara = document.getElementById("inputPara");

function changeTextpara(){
    inputpara.textContent = inputField.value;
}
//Task 5 End