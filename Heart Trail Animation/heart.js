let bodyE = document.querySelector("body");
bodyE.addEventListener("mousemove",(event)=>{
    let xPos=event.offsetX;
    let yPos=event.offsetY;
    let spanE = document.createElement("span");
    spanE.style.left=xPos+"px";
    spanE.style.top=yPos+"px";
    let size=Math.random()*100;// for the size to be betwenn 0 and 100
    spanE.style.width=size+"px";
    spanE.style.height=size+"px";
    bodyE.appendChild(spanE);
    setTimeout(()=>{
        spanE.remove();
    }, 3000)//remove after 3s
    

})