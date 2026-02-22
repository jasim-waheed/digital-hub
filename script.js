// Loader
window.addEventListener("load",function(){
document.getElementById("loader").style.display="none";
});

// Mobile Menu
function toggleMenu(){
let menu=document.getElementById("menu");
menu.style.display=menu.style.display==="flex"?"none":"flex";
}

// Typing Animation
const words=["Digital Marketer","Meta Certified Associate","Ads Specialist","SEO Expert"];
let i=0,j=0,currentWord="",isDeleting=false;

function type(){
currentWord=words[i];

if(isDeleting){
document.querySelector(".typing").textContent=currentWord.substring(0,j--);
}else{
document.querySelector(".typing").textContent=currentWord.substring(0,j++);
}

if(!isDeleting && j===currentWord.length+1){
isDeleting=true;
setTimeout(type,1000);
return;
}

if(isDeleting && j===0){
isDeleting=false;
i=(i+1)%words.length;
}

setTimeout(type,isDeleting?50:100);
}

type();

// Theme Toggle
document.getElementById("themeToggle").addEventListener("click",function(){
document.body.classList.toggle("light");
});

// WhatsApp Direct Message
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // WhatsApp text
  let waText = `Hello Huzaifa,%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
  window.open(`https://wa.me/923049219594?text=${waText}`, "_blank");

  // Email text
  let mailSubject = encodeURIComponent("Inquiry from Website");
  let mailBody = encodeURIComponent(`Hello Huzaifa,\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);
  window.open(`mailto:huzaifadigitalmarketing12@gmail.com?subject=${mailSubject}&body=${mailBody}`, "_blank");
});
