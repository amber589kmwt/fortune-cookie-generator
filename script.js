// Fortune messages
const fortunes=[
  "Eat your vegetables",
  "Be wary of people with hair",
  "Bring an umbrella with you",
  "You should get a cat",
  "Eat some lasagna!!!",
  "Borrow a pen",
  "Run a mile",
  "Don't forget your wallet",
  "You will find luck in your shoes",
  "GO GET PANDA EXPRESS",
  "Get a job",
  "Hydration!",
  "You will get a scam call in the near future",
  "You will trip soon",
  "Get a life",
  "You will be very lucky if you gamble",
  "Luck follows those who frolick",
  "you should donate",
  "careful not to drop your phone"
  ];
  
  //select elements
  const fortuneText=document.getElementById("fortune");
  const cookieBtn=document.getElementById("cookieBtn");
  
  //Event: button click
  cookieBtn.addEventListener("click", () => {
    const randomIndex=Math.floor(Math.random()*fortunes.length);
    fortuneText.textContent=fortunes[randomIndex];
  });
  
  //Load saved count from localStorage, or start at 0
  let count=localStorage.getItem("clickCount") || 0;
  const unlockedBadges=JSON.parse(localStorage.getItem("badges")) || [];
  
  const button=document.getElementById("cookieBtn");
  const countDisplay=document.getElementById("count");
  const badgeList=document.getElementById("badgeList");
  
  //Show the saved count on page load
  countDisplay.textContent=count;
  
  //Define badge milestones
  const badgeMilestones=[
    {clicks: 1, name: "Welcome to the Club"},
    {clicks: 100, name: "Three-Digit Club"},
    {clicks: 300, name: "Dedicated Cookier"},
    {clicks: 500, name: "Click Master"},
    {clicks: 800, name: "Not bored yet huh?"},
    {clicks: 1000, name: "Welcome to the 1K Club"},
    {clicks: 3000, name: "You should go touch some grass"},
    {clicks: 5000, name: "Let me guess, you're unemployed"},
    {clicks: 8000, name: "Nah, you probably have an auto-clicker"},
    {clicks: 10000, name: "10k Club, but that's not something to be proud of"},
    {clicks: 30000, name: "Get bored already"},
    {clicks: 50000, name: "Just go away please"},
    {clicks: 80000, name: "Unemployed Final Boss"},
    {clicks: 95000, name: "I'm worried for you..."},
    {clicks: 100000, name: "100K Club, look how much time you've wasted"},
    ];
    
    //Show any badges already unlocked
    function displayBadges() {
      badgeList.innerHTML="";
      unlockedBadges.forEach(badge=> {
        const li=document.createElement("li");
        li.textContent=badge;
        badgeList.appendChild(li);
      });
    }
    displayBadges();
    
  //Add clicks and check for badges
  button.addEventListener("click", () => {
    count++;
    countDisplay.textContent=count;
    localStorage.setItem("clickCount", count); //save updated count
    //Check for new badges
    badgeMilestones.forEach(badge=> {
      if (count >=badge.clicks && !unlockedBadges.includes(badge.name)) {
        unlockedBadges.push(badge.name);
        showToast(" ~New Badge Unlocked~  " +badge.name, "badge");
        localStorage.setItem("badges", JSON.stringify(unlockedBadges));
        displayBadges();
      }
    });
  });
  
 //Toast system with stacking
 function showToast(message, type="") {
   const container=document.getElementById("toast-container");
   
   const toast=document.createElement("div");
   toast.classList.add("toast");
   if (type) toast.classList.add(`toast-${type}`);
   toast.textContent=message;
   
   container.appendChild(toast);
   
   //Hide after 5s
   setTimeout(() => {
     toast.remove();
   }, 5000); //hide after 5 seconds
 }
 
 //Reset button
 const resetBtn=document.getElementById("resetBtn");
 
 resetBtn.addEventListener("click", () => {
   if (confirm("Are you sure you want to reset?")) {
     //Clear saved data
     localStorage.removeItem("clickCount");
     localStorage.removeItem("badges");
     
     //Reset variables
     count=0;
     unlockedBadges.length=0;
     
     //Update displayBadgescountDisplay.textContent=count;
     displayBadges();
     
     //Show fancy notification
     showToast("Progress has been reset!", "reset");
   }
 });
 
 const nightToggle = document.getElementById("nightToggle");

// Load saved preference
if (localStorage.getItem("nightMode") === "true") {
document.body.classList.add("night-mode");
nightToggle.checked = true;
}

nightToggle.addEventListener("change", () => {
document.body.classList.toggle("night-mode");
localStorage.setItem("nightMode", nightToggle.checked);
});