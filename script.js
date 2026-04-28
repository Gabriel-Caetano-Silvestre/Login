document.getElementById("meuForm").addEventListener("submit", function() {

  let usuario = document.getElementById("user").value;
  let senha = document.getElementById("pass").value;

  if (usuario === "admin" && senha === "123") {
    alert("Login com sucesso!");
  } else {
    alert("Usuário ou senha errados.");
  }
});

