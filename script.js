const defaults={
 name:"Mounika Chitturi",
 title:"AI & Data Science Student",
 email:"mounichitturi@gmail.com",
 github:"https://github.com/chitturimounika15",
 linkedin:"https://www.linkedin.com/in/chitturi-mounika-67aa28336",
 resume:"",
 intro:"Motivated Computer Science student passionate about Artificial Intelligence, Data Science, and building practical technology that solves real-world problems.",
 projects:{heart:"",chatbot:"",price:"",steiner:"",eda:""}
};
let data=JSON.parse(localStorage.getItem("mounikaPortfolio")||"null")||structuredClone(defaults);

const $=id=>document.getElementById(id);
function apply(){
  $("displayName").innerHTML=data.name.replace(/ (.*)$/, " <em>$1</em>");
  $("displayTitle").textContent=data.title;
  $("displayIntro").textContent=data.intro;
  $("displayEmail").textContent=data.email+" ↗";
  $("emailLink").href="mailto:"+data.email;
  $("githubTop").href=data.github||"#"; $("githubLink").href=data.github||"#";
  $("linkedinTop").href=data.linkedin||"#"; $("linkedinLink").href=data.linkedin||"#";
  document.querySelectorAll(".project-link").forEach(a=>{a.href=data.projects[a.dataset.project]||"#"});
  if(data.resume){ /* resume is available for future custom button */ }
  $("year").textContent=new Date().getFullYear();
}
function fillForm(){
  $("fName").value=data.name;$("fTitle").value=data.title;$("fEmail").value=data.email;
  $("fGithub").value=data.github;$("fLinkedin").value=data.linkedin;$("fResume").value=data.resume;
  $("fIntro").value=data.intro;
  $("pHeart").value=data.projects.heart;$("pChatbot").value=data.projects.chatbot;$("pPrice").value=data.projects.price;
  $("pSteiner").value=data.projects.steiner;$("pEda").value=data.projects.eda;
}
$("openEditor").onclick=()=>{$("editorModal").classList.add("open");fillForm()};
$("closeEditor").onclick=()=>$("editorModal").classList.remove("open");
$("editorModal").addEventListener("click",e=>{if(e.target===$("editorModal"))$("editorModal").classList.remove("open")});
$("editorForm").addEventListener("submit",e=>{
  e.preventDefault();
  data={
    name:$("fName").value.trim()||defaults.name,title:$("fTitle").value.trim()||defaults.title,email:$("fEmail").value.trim()||defaults.email,
    github:$("fGithub").value.trim(),linkedin:$("fLinkedin").value.trim(),resume:$("fResume").value.trim(),intro:$("fIntro").value.trim()||defaults.intro,
    projects:{heart:$("pHeart").value.trim(),chatbot:$("pChatbot").value.trim(),price:$("pPrice").value.trim(),steiner:$("pSteiner").value.trim(),eda:$("pEda").value.trim()}
  };
  localStorage.setItem("mounikaPortfolio",JSON.stringify(data));apply();
  $("saveNote").classList.add("show");setTimeout(()=>$("saveNote").classList.remove("show"),1800);
});
$("resetData").onclick=()=>{if(confirm("Reset all portfolio details to the original values?")){data=structuredClone(defaults);localStorage.removeItem("mounikaPortfolio");fillForm();apply()}};

$("menuBtn").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.querySelector("nav").classList.remove("open"));

const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(e=>observer.observe(e));
apply();

// Theme switcher
const themeToggle=document.getElementById("themeToggle");
let lightMode=localStorage.getItem("portfolioTheme")==="light";
function setTheme(){
  document.body.classList.toggle("light-theme",lightMode);
  if(themeToggle) themeToggle.textContent=lightMode?"☾ Dark":"☀ Light";
}
if(themeToggle){themeToggle.onclick=()=>{lightMode=!lightMode;localStorage.setItem("portfolioTheme",lightMode?"light":"dark");setTheme()};setTheme();}
