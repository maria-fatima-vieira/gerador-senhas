function gerarSenha() {
    let tamanho = document.getElementById("tamanho").value;

    let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%¨&*?";
    let senha = "";

  for (let i = 0; i < tamanho; i++) {
    let aleatorio = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[aleatorio];
  }

  document.getElementById("senha").value = senha;

  if (campoSenha.value === "") {
        alert("Gere uma senha primeiro!");
        return;
    }

    campoSenha.select();
    document.execCommand("copy");

    alert("senha copiada!");
}

