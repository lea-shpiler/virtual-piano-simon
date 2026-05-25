//It will onlywork if you have dowloaded "MP3" files in your Project. You can download all sounds from https://archive.org/details/24-piano-keys
let song_1 = [8,3,8,6,8];
let temp = [];
let index = 1;
temp = song_1.slice(0, index);
let counter = 0;
let makash;
let keyMap;
let isLightActive = false
let song
let song1
let Mistake = 0;
let choose = localStorage.getItem('userSelection');

// let randomSong=Math.floor(Math.random()*3);
// console.log(randomSong+1);
// let t="song_"+(randomSong+1)
// temp = t.slice(0, index);
let pageOfInstructions = document.getElementsByClassName("pageOfInstructions")
function seeInstructions() {
    pageOfInstructions[0].style.display = "block";
  
}

function winer(){
    let pWin=document.getElementById('pWin')
    score();
    pageOfInstructions[1].style.display = "block";
   pWin.innerText="🏆צברת "+counter+" נקודות 🏆"
    
}

 function openScore(){
    event.preventDefault()
    window.location = './record.html'
 }
 function Instructions(){
    seeInstructions();
 }
function openHome(){
    event.preventDefault()
    window.location = './home.html'
}
function startagain(){
    event.preventDefault()
    window.location = './game.html'
}



let div = document.getElementsByClassName("piano-container")[0];
if(choose==1){
    document.getElementsByTagName('nav')[0].style.display='none'
  document.getElementsByTagName('span')[0].style.display='block'
}
let ul = document.createElement('ul');
div.append(ul);
ul.setAttribute("class", "piano-keys-list");
console.log(choose)
for (let i = 1; i <= 24; i++) {
    let li = document.createElement('li');
    ul.append(li);
    li.setAttribute('data-key', i);

    li.addEventListener('mousedown', down);
    li.addEventListener('mouseup', up);


    if (i < 8 || i > 12) {
        if (i % 2 != 0)
            li.setAttribute("class", "white");
        else
            li.setAttribute("class", "black");
    }
    if ((i > 7 && i < 13) || i > 19) {
        if (i % 2 != 0)
            li.setAttribute("class", "black");
        else
            li.setAttribute("class", "white");
    }
}

document.addEventListener('keydown', function (event) {
    keyMap = {
        'Q': 1,
        '2': 2,
        'W': 3,
        '3': 4,
        'E': 5,
        '4': 6,
        'R': 7,
        'T': 8,
        '6': 9,
        'Y': 10,
        '7': 11,
        'U': 12,
        'I': 13,
        '9': 14,
        'O': 15,
        '0': 16,
        'P': 17,
        '-': 18,
        ']': 19,
        ',': 20,
        'L': 21,
        '.': 22,
        ';': 23,
        '/': 24
    };

    makash = event.key.toUpperCase();
    if (keyMap[makash] && !isLightActive) { // בדיקת מצב הפונקציה light
        let keyElement = document.querySelector(`li[data-key="${keyMap[makash]}"]`);
        if (keyElement) {
            addKeyColor(keyElement);
            setTimeout(() => removeKeyColor(keyElement), 200); // מסיר את ה-class אחרי 200ms
            checkKey(keyElement);
        }
    }
});

function addKeyColor(element) {
    element.classList.add("keyColor");
}

function removeKeyColor(element) {
    element.classList.remove("keyColor");
}

function down(event) {
    if (!isLightActive) { // בדיקת מצב הפונקציה light
        addKeyColor(event.currentTarget);
        checkKey(event.currentTarget);

    }

}

function up(event) {
    { // בדיקת מצב הפונקציה light
        removeKeyColor(event.currentTarget);
    }
}
let checkIndex = 0;
function checkKey(element) {
    let checkey = element.getAttribute('data-key');
    if (choose == 1) {
        song = new Audio("../audio/" + checkey + ".mp3");
        song.play();
    }
    if (choose != 1) {
        counter++;

        if (temp[checkIndex] != checkey) {
            let heart = document.getElementsByClassName('heart')[Mistake].innerText = " "
            song1 = new Audio("../audio/צליל טעות.wav");
            song1.play();
            Mistake++;
            counter--;
            if (Mistake == 3) {
                song = new Audio("../audio/mistake1.mp3");
                song.play();
                showGameOver();
                return;
            }
        }
        if (checkIndex == song_1.length -1) {
            song1 = new Audio("../audio/מחיאות כפים.wav");
            song1.play();
            winer();
               return;
        }
        song = new Audio("../audio/" + checkey + ".mp3");
        song.play();
        if (checkIndex == temp.length - 1) {
            index++;
            temp = song_1.slice(0, index);
            light(temp);
            checkIndex = 0;
        } else {

            checkIndex++;
        }
    }
}

let liElements = Array.from(ul.children);

light(temp);

function light(arr) {
    if (choose != 1) {
        isLightActive = true; 
        console.log(arr);
        let x, keyIndex, key;
        x = 0;
        let seti = setInterval(() => {
            if (key)
                key.style.backgroundColor = '';

            if (x == arr.length) {
                clearInterval(seti);
                isLightActive = false; // סיום פעולת light
            } else {
                keyIndex = arr[x++] - 1;
                key = liElements[keyIndex];
                song = new Audio("../audio/" + (keyIndex + 1) + ".mp3");
                song.play()
                key.style.backgroundColor = '#92FE9D';

            }
        }, 500);
    }
}

function showGameOver() {
    score();
    let gameOverElement = document.createElement("div");
    gameOverElement.id = "gameOverElement";
    let sayGameOver = document.createElement("div");
    sayGameOver.id = "sayGameOver";
    let sayGameOverChild = document.createElement("img");
    sayGameOverChild.src = "../images/yael.jpg";
    sayGameOver.append(sayGameOverChild);
    sayGameOverChild = document.createElement("p");
    sayGameOverChild.innerText = "😱oh no😱";
    sayGameOver.append(sayGameOverChild);
    sayGameOverChild = document.createElement("p");
    sayGameOverChild.innerText = " צברת " + (+counter) + " נקודות";
    sayGameOver.append(sayGameOverChild);
    sayGameOverChild = document.createElement("p");
    sayGameOverChild.innerText = "🏆"+" השיא שלך " + player.score + " נקודות"+"🏆";
    sayGameOverChild. addEventListener("click", () => location.replace("../html/record.html"))
    sayGameOver.append(sayGameOverChild);

    let button = document.createElement("div");
    button.id = "button";
    sayGameOver.append(button);

    sayGameOverChild = document.createElement("button");
    sayGameOverChild.innerText = "התחל משחק חדש";
    sayGameOverChild.addEventListener("click", () => location.replace("../html/game.html"));
    button.append(sayGameOverChild);
    sayGameOverChild = document.createElement("button");
    sayGameOverChild.innerText = "חזור למסך הבית";
    sayGameOverChild.addEventListener("click", () => location.replace("../html/home.html"))
    button.append(sayGameOverChild);
    gameOverElement.append(sayGameOver);
    let body = document.querySelector("body");
    body.append(gameOverElement);
    
}

   
let player
function score() {
     player = JSON.parse(sessionStorage.getItem("loggedInUser"))
    if (player.score < counter) {
        player.score = counter;
        let userNum=player.userNum
        localStorage.setItem('name'+userNum, JSON.stringify(player)); 
        sessionStorage.setItem('loggedInUser', JSON.stringify(player)); 
    }
}









