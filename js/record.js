let count=localStorage.getItem('usersCount');
let all=[]
let allNum=[]
for(let i=1; i<=count; i++){
let user=JSON.parse(localStorage.getItem('name'+i))
user=user.score
    all.push(user)
   allNum.push(i)
   
}
console.log(all)
for(let j=0; j<all.length; j++){
for(let i=0;i<all.length-1; i++){
    if(all[i]<all[i+1]){
        let temp=all[i+1];
        all[i+1]=all[i]
        all[i]=temp
        let tempNum=allNum[i+1];
        allNum[i+1]=allNum[i]
        allNum[i]=tempNum
    }
  
}
}

console.log(all)
console.log(allNum)

let d=document.getElementsByClassName('leaderboard')

for(let i=0;i<all.length&&i<5; i++){
    let div=document.createElement('div')
    div.classList.add("entry");
    d[0].append(div);
}
for(let i=0;i<all.length&&i<5; i++){
    let div1=document.createElement('div')
    div1.classList.add("entry1");
    d[1].append(div1);
}
let dAll=document.getElementsByClassName('entry')
let dAll1=document.getElementsByClassName('entry1')

    for(let i=0;i<all.length||i<5; i++){
        let person=JSON.parse(localStorage.getItem('name'+allNum[i]))
        let pName=person.pname
        dAll[i].innerText=pName
        dAll1[i].innerText=all[i]
    }

    function goBack() {
        window.location = './game.html';
    }