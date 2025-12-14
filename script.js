document.querySelectorAll(".card").forEach(card=>{
  card.addEventListener("mouseenter",()=>{
    card.style.boxShadow="0 15px 40px rgba(0,0,0,.8)";
  });
  card.addEventListener("mouseleave",()=>{
    card.style.boxShadow="none";
  });
});
