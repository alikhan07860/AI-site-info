function showMessage(){
document.getElementById("message").innerHTML =
"AI is most powerful when humans and machines work together.";
}

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeBtn.innerHTML="☀";
}
else{
themeBtn.innerHTML="🌙";
}
});