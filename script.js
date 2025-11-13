// Dark Mode Toggle
const toggle=document.getElementById("darkModeToggle");
const html=document.documentElement;

// Load saved mode
if (localStorage.getItem("theme")==="dark"){
    html.classList.add("dark");
    toggle.textContent="☀️";
}else{
    html.classList.remove("dark");
    toggle.textContent="🌙";
}

// Toggle on click
toggle.addEventListener("click",()=>{
    html.classList.toggle("dark");
    const isDark=html.classList.contains("dark");
    localStorage.setItem("theme",isDark? "dark":"light");
    toggle.textContent=isDark? "☀️" : "🌙";
});

// Smooth Scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click",function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrolIntoView({
            behavior:"smooth"
        });
    });
});