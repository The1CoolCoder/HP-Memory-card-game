//variables
var errors = 0;
var cardList = [
    "darkness",
    "double",
    "fairy",
    "fighting",
    "fire",
    "grass",
    "lightning",
    "metal",
    "psychic",
    "water"
];
var rows = 4;
var columns = 5; 
var Cardset;
var board = [];
var card1Selected;
var card2Selected;

window.onload = function() {
    shuffleCards();
    startGame();
}

function shuffleCards() {
    Cardset = cardList.concat(cardList);//gives us 2 of each card 
    //shuffle cards 
    for (let i = 0; i < Cardset.length; i++){
        let j = Math.floor(Math.random() * Cardset.length);//get random index
        //swap
        let temp = Cardset[i];
        Cardset[i] = Cardset[j];
        Cardset[j] = temp;
    }

}

function startGame() {
    //arrange  the board 4x5
   
    for (let r = 0; r < rows; r++) {
         let rows = [];
        for (let c = 0; c < columns; c++) {
            let cardImg = Cardset.pop();
            let card = document.createElement("img");
            card.id = r.toString() + "-" + c.toString();
            card.src  = "./Assets/" + cardImg + ".png"; //set image source
            card.classList.add("card");
            card.addEventListener("click", selectCard);
            document.getElementById("board").append(card);
            rows.push(cardImg);
        }
        board.push(rows);
    }
    console.log(board);
    setTimeout(hideCard, 3000);//hide cards after 3 seconds
}

function hideCard(){
    for (let r = 0; r < rows; r++) {
        for(let c = 0; c < columns; c++){
            let card =  document.getElementById(r.toString() + "-" + c.toString());
            card.src = "./Assets/back.png";
        }
    }
}

function selectCard() {
    if(this.src.includes("back.png")){
        if(!card1Selected){
            card1Selected = this;
            let coords = card1Selected.id.split("-"); //"0-1" -> ["0","1"]
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);
            card1Selected.src = "./Assets/" + board[r][c] + ".png";
        }   
        else if(!card2Selected && this != card1Selected){
            card2Selected = this;
            let coords = card2Selected.id.split("-");
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);
            card2Selected.src = "./Assets/" + board[r][c] + ".png";

            setTimeout(update, 1000);
         } 
        }
}

function update() {
    //if cards arent the same flip them back 
    if(card1Selected.src != card2Selected.src){
        card1Selected.src = "./Assets/back.png"; 
        card2Selected.src = "./Assets/back.png";
        errors += 1;
        document.getElementById("errors").innerText = errors;
    }
    card1Selected = null;
    card2Selected = null;
}