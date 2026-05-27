function checkPassword(){

  const password = document.getElementById("password").value;

  if(password === "1289"){

    window.location.href = "him.html";

  }

  else{

    document.getElementById("error").innerHTML =
    "Wrong Password ❤️";

  }

}