function changecolor(colorname){
    let body=document.querySelector("body");
    body.style.backgroundColor=colorname;
}
 let allbtn=document.querySelectorAll(".box>button");
 console.log(allbtn);
 allbtn.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        console.log(e.target.value)
        changecolor(e.target.value)
    })
 })