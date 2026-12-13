// THE ATTENTION TRAP — Version 2.0 interactions
console.log("Welcome to THE ATTENTION TRAP!");
document.addEventListener("DOMContentLoaded",function(){
 const modal=document.querySelector(".chart-modal"),modalImage=document.querySelector(".modal-image"),caption=document.querySelector(".modal-caption");
 document.querySelectorAll(".chart-card img").forEach(function(img){img.addEventListener("click",function(){if(!modal)return;modalImage.src=img.src;modalImage.alt=img.alt;caption.textContent=img.closest(".chart-card").querySelector("h3").textContent;if(modal.showModal)modal.showModal();});});
 const close=document.querySelector(".modal-close");if(close)close.addEventListener("click",function(){modal.close();});
 if(modal)modal.addEventListener("click",function(e){if(e.target===modal)modal.close();});
 const topButton=document.querySelector(".back-to-top");if(topButton){window.addEventListener("scroll",function(){topButton.classList.toggle("visible",window.scrollY>450);},{passive:true});topButton.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});}
 const sections=document.querySelectorAll("main section[id]"),links=document.querySelectorAll("nav a");if("IntersectionObserver"in window){const observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting)links.forEach(function(link){link.classList.toggle("active",link.hash==="#"+entry.target.id);});});},{rootMargin:"-35% 0px -55% 0px"});sections.forEach(function(section){observer.observe(section);});}
});