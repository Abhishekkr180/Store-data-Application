function addData() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const gender = document.getElementById("gender").value.trim();
  let data = JSON.parse(localStorage.getItem("data")) || [];



  if (!name || !email || !password || !gender) {
    alert("you can't submit empty fields !!");
    return;
  } 
  const nameRegex = /^[A-Za-z\s]+$/;
  if (name === "" || !nameRegex.test(name)) {
    alert("Please enter a valid name ,letters and spaces only.");
    nameInput.focus();
    e.preventDefault();
  } 

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    alert('email address is required')
  } else if (!emailRegex.test(email)) {
    alert('enter valid email address')
    return
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (password === "") {
    alert('please fill the Password')
  } else if (!passwordRegex.test(password)){
    alert('your password must contain one uppercase and digits and minimum character must be 6')
    return
  }

  const newData = {
    name: name,
    email: email,
    password: password,
    gender: gender,
  };
  data.push(newData);
  localStorage.setItem("data", JSON.stringify(data));


  alert('login successfuly')

   
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("gender").value = "";

}

