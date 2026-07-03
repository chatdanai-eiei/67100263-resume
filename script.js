const btn = document.getElementById("themeBtn");
const cards = document.querySelectorAll(".card");

let dark = true;

btn.onclick = function(){

    if(dark){

        document.body.style.background =
        "linear-gradient(135deg,#0F172A,#1E293B,#111827)";

        document.body.style.color = "white";

        cards.forEach(card=>{
            card.style.background="rgba(30,41,59,.85)";
            card.style.border="1px solid rgba(255,255,255,.1)";
        });

        btn.innerHTML="Light Mode";
        dark=false;

    }else{

        document.body.style.background =
        "linear-gradient(135deg,#4B1D8F,#6A1FB3,#F28C28)";

        document.body.style.color="white";

        cards.forEach(card=>{
            card.style.background="rgba(255,255,255,.12)";
            card.style.border="1px solid rgba(255,255,255,.18)";
        });

        btn.innerHTML="Dark Mode";
        dark=true;

    }

}