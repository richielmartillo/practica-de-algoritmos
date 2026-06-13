function verificarPalindromo(paravra) {
    let paravraInvertida = palavra.split("").reverse().join("");

    if (palavra === palavraInvertida) {
        return true;
    } else {
        return false;
    }

    console.log(verificarPalindromo("ovo"));
    console.log(verificarPalindromo("casa"));
}