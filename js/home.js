
if(sessionStorage.getItem("name")==null){
  document.getElementById('hello').innerHTML="welcome"
}
  else{
document.getElementById('hello').innerHTML+=' '+ sessionStorage.getItem("name")
}
function choose(num) {
    if (num==1) {
        let choose=event.currentTarget
      localStorage.setItem('userSelection',num)
       event.preventDefault()
      window.location = './game.html'
        return;
    }else
    
        { choose=event.currentTarget
            localStorage.setItem('userSelection',num)
          if(sessionStorage.getItem("loggedInUser") == null){
            event.preventDefault()
            window.location = './form.html'
            return;
          }
          else{
               event.preventDefault()
              window.location = './game.html'
              return;
          }
          
          }
           
       
    }
    function out(){
      sessionStorage.removeItem('loggedInUser')
      sessionStorage.removeItem('name')
   document.getElementById('hello').innerHTML="welcome"

    }
  
