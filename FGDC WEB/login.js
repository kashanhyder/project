function showSignup(){
  document.querySelector('.login').style.display='none';
  document.querySelector('.signup').style.display='block';
}

function showLogin(){
  document.querySelector('.signup').style.display='none';
  document.querySelector('.login').style.display='block';
}

function loginUser(){
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPass").value;

  const correctEmail = "admin@gmail.com";
  const correctPassword = "123456";

  if(username === "" || password === ""){
    alert("Email aur password required hai");
    return;
  }

  if(username !== correctEmail || password !== correctPassword){
    alert("Wrong email or password");
    return;
  }

  alert("Login successful");
}
