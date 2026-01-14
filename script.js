let button=document.getElementById("btn");
let text=document.getElementById("text");
button.addEventListener("click",function(){
         if(text.style.display==="none"){
              text.style.display="block";
                button.innerText="hide";
         }
         else{
            text.style.display="none";
                button.innerText="show";
         }
});
 
