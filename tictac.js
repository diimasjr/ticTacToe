
var tab; //Tabuleiro 3x3
var player0 = "O";
var playerX = "X";
//O player0 inicia o jogo
var player_atual = player0;
var gameOver = false;
//Quando iniciar a página - chama a função
//iniciar jogo
window.onload = function(){
    iniciarJogo();
}
//Função para iniciar jogo
function iniciarJogo(){
tab = [
    ['','',''],
    ['','',''],
    ['','','']
]
//Preencher o tab com divs que serão quadros
for (let lin = 0; lin<3; lin++){
    for(let col = 0; col<3; col++){
        //<div id="0-0"></div>
        let quadro = document.createElement("div");
        //Converte para 0-0
        quadro.id = lin.toString()+"-"+col.toString();
        quadro.classList.add("quadro");
        if(lin == 0 || lin == 1){
            quadro.classList.add("linha_horizontal");
        }
        if(col == 0 || col == 1){
            quadro.classList.add("linha_vertical");
        }
        quadro.addEventListener("click", alterarQuadro);
        quadro.innerText = "";
        document.getElementById("tab").appendChild(quadro);
    }
}
}

function alterarQuadro(){

    if(gameOver){
        return;
    }

    //Quando o user der o clique, pega-se as coordenadas
    let coords = this.id.split("-");
    // <div id="0-0" class="quadro"> 
    let l = parseInt(coords[0]); //linha
    let c = parseInt(coords[1]); //coluna

    //antes de fazer a mudança, vamos verificar
    //se o local já foi preenchido
    if(tab[l][c] != ''){
        return;
    }

    tab[l][c] = player_atual;
    this.innerText = player_atual;

    //mudar o jogador
    if(player_atual == player0){
        //Se o player é 0, então muda pro x
        player_atual = playerX;
    }
    else {
        player_atual = player0;
    }

    //checagem do vencedor
    checarGanhador();
}

function checarGanhador(){

    //checagem horizontal
    for (let lin = 0; lin<3; lin++){
        if(tab[lin][0] == tab[lin][1] && tab[lin][1] == tab[lin][2] && tab[lin][0]!=''){
            //Caso exista vencedor
            
            for(let i = 0; i< 3; i++){
                let quadro = document.getElementById(lin.toString()+"-"+i.toString());
                quadro.classList.add("ganhador");
            }
            gameOver=true;          
            return;
        }
    }

    //checagem na vertical
    for (let col = 0; col<3; col++){
        if(tab[0][col] == tab[1][col] && tab[1][col] == tab[2][col] && tab[0][col]!=''){
            gameOver = true;
        }
    }

    //checagem na diagonal
    if(tab[0][0] == tab[1][1] && tab[1][1] == tab[2][2] && tab[0][0] != ''){
        gameOver = true;
    }

    //checagem da anti-diagonal
    if(tab[0][2] == tab[1][1] && tab[1][1] == tab[2][0] && tab[0][2] != ''){
        gameOver = true;
    }
}




