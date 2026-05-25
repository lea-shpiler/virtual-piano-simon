// עיצוב בנוי של הטופס
const eyeoff = document.querySelector(".eyeicon"),
    input = document.querySelector(".inputtext");
grad = document.querySelector(".grad");
eyeoff.addEventListener("click", () => {
    eyeoff.classList.toggle("none");
    grad.classList.toggle("pause");
    input.type === "password" ? (input.type = "text") : (input.type = "password");
});
for (let i = 0; i < 800; i++) {
    let cube = `
<div class="cube"></div>
            `;
    document.querySelector(".cubes").insertAdjacentHTML("afterbegin", cube);
}

// מוזיקת רקע
let song1 = new Audio("../audio/sign in.mp3");
song1.paused

function playmusic() {
    if (song1.paused) {
        song1.loop = "allow";
        song1.play();
        event.currentTarget.innerText = '🔊';
    } else {
        song1.pause();
        event.currentTarget.innerText = '🔇';
    }
}


let bUp = document.getElementById('sighnup')
let bIn = document.getElementById('startPlaying')


function signUpIn() {

    let loginLink = document.getElementById('loginLink')
    let colorgreen = document.getElementsByClassName('colorgreen')[0]
    if (loginLink.innerText == 'Sign up') {
        colorgreen.innerText = "Sign up"
        loginLink.innerText = 'Sign In'
        pEmail.style.display = 'block'
        bIn.style.display = 'none'
        bUp.style.display = 'block'
    }
    else {

        colorgreen.innerText = 'Sign In'
        loginLink.innerText = 'Sign up'
        pEmail.style.display = 'none'
        bUp.style.display = 'none'
        bIn.style.display = 'block'

    }
}



function nextPage() {
    let name = document.getElementById('pName').value;
    let email = document.getElementById('pEmail').value;
    let password = document.getElementById('pPassword').value;

    if (!name || !email || !password) {
        alert('בבקשה תמלא את כל הנתונים ');
        return;
    }

    let usersCount = localStorage.getItem('usersCount');
    if (!usersCount) {
        usersCount = 0;
    }
    // /בדיקה האם המשתמש כבר קייםל
    for (let i = 1; i <= usersCount; i++) {

        if (localStorage.getItem('usersCount')) {
            let stored = JSON.parse(localStorage.getItem('name' + i));
            if (stored)
                if ((stored.pname == name&&stored.email==email&&stored.password==password)) {
                    alert('המשתמש כבר קיים');
                    return; // מפסיק את ריצת הפונקציה אם המשתמש כבר קיים
                }
        }
    }
    usersCount++;
    let myuser = {
        'pname': name,
        'email': email,
        'password': password,
        'score':0,
        'userNum':usersCount
    }
    
    
    localStorage.setItem("name" + usersCount, JSON.stringify(myuser));
    localStorage.setItem('usersCount', usersCount);
    sessionStorage.setItem('loggedInUser', JSON.stringify(myuser))
    sessionStorage.setItem('name', name);
    
    alert('נרשמת למערכת בהצלחה');
    event.preventDefault()
    window.location = './game.html'
    return;





    // ניקוי תיבות הקלט
    document.getElementById('pName').value = '';
    document.getElementById('pEmail').value = '';
    document.getElementById('pPassword').value = '';
}

function loginUser() {

    let name = document.getElementById('pName').value;
    let password = document.getElementById('pPassword').value;

    let usersCount = localStorage.getItem('usersCount') || 0;

    // Check if the user exists in the system and if the password is correct
    for (let i = 1; i <= usersCount; i++) {
       
        let storedName = JSON.parse(localStorage.getItem('name' + i));

        if (storedName&&(storedName.pname == name && storedName.password == password)) {
            let storedName = JSON.parse(localStorage.getItem('name' + i));
            sessionStorage.setItem('name', name);
            sessionStorage.setItem('loggedInUser', JSON.stringify(storedName)); // Store the name in sessionStorage
            event.preventDefault()
            window.location = './game.html'
           


        }
     
    }
}


