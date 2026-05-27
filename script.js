var tela = document.getElementById("display"); //tela
var btns = document.getElementsByTagName("button"); //pega todos os botões da tela
var aux = "" //variável auxiliar

//função de atualizar tela
function updateDisplay() {
    tela.innerHTML = aux || "0";
}

//função de apagar tela
function clearAll(){
    aux = "";
    updateDisplay();
}

//função de apagar último caractere
function backspace() {
    if (aux.length > 0) {
        aux = aux.substring(0, aux.length - 1);
    }
    tela.innerHTML = aux || "0";
}

//função de captura de tecla
function pressed(v){
    aux += v;
    updateDisplay();
}

//captura de tecla do teclado
document.addEventListener("keydown", function(event){

    //impede comportamento padrão
    event.preventDefault();

    var tecla = event.key;

    //números e operadores
    if (
        (tecla >= "0" && tecla <= "9") ||
        tecla === "+" ||
        tecla === "-" ||
        tecla === "*" ||
        tecla === "/" ||
        tecla === "."
    ) {
        pressed(tecla);
    }

    //enter = calcular
    if (tecla === "Enter") {
        calculate();
    }

    //backspace
    if (tecla === "Backspace") {
        backspace();
    }

    //escape = limpar
    if (tecla === "Escape") {
        clearAll();
    }
});

//função de calcular
function calculate(){
    try {
        if (aux === "") {
            return;
        }
        aux = eval(aux).toString();
        updateDisplay();
    } catch (error) {
        tela.innerHTML = "Erro";
        aux = "";
    }
}

//inicia display com 0
updateDisplay();