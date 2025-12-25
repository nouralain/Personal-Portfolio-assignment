// ^ Write your JavaScript code here
const themeBtn = document.getElementById("theme-toggle-button");
const htmlTag = document.documentElement;
const bodyTag = document.body;
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");
const gearBtn = document.getElementById("settings-toggle");
const sideBar = gearBtn.nextElementSibling;
const closeBtnSidebar = document.getElementById("close-settings");
const fontBtns = document.querySelectorAll(".font-option");
const themeContainer = document.getElementById("theme-colors-grid");
const resetSettingsBtn = document.getElementById("reset-settings");
const portfolioCards = document.querySelectorAll(".portfolio-item");
const portfolioFilter = document.querySelectorAll(".portfolio-filter");
const testimonialCards=document.querySelectorAll(".testimonial-card");
const btnNext=document.getElementById("next-testimonial")
const btnPrev=document.getElementById("prev-testimonial")
let colorBtns = [
  {
    title: "Purple Blue",
    primaryColor: "#6366f1",
    secondaryColor: "#8b5cf6",
    accentColor: "#a855f7",
    gradient: "(99, 102, 241), rgb(139, 92, 246)",
  },
  {
    title: "Pink Orange",
    primaryColor: "#ec4899",
    secondaryColor: "#f97316",
    accentColor: "#fb923c",
    gradient: "(236, 72, 153), rgb(249, 115, 22)",
  },
  {
    title: "Green Emerald",
    primaryColor: "#10b981",
    secondaryColor: "#059669",
    accentColor: "#34d399",
    gradient: "(16, 185, 129), rgb(5, 150, 105)",
  },
  {
    title: "Blue Cyan",
    primaryColor: "#3b82f6",
    secondaryColor: "#06b6d4",
    accentColor: "#22d3ee",
    gradient: "(59, 130, 246), rgb(6, 182, 212)",
  },
  {
    title: "Red Rose",
    primaryColor: "#ef4444",
    secondaryColor: "#f43f5e",
    accentColor: "#fb7185",
    gradient: "(239, 68, 68), rgb(244, 63, 94)",
  },
  {
    title: "Amber Orange",
    primaryColor: "#f59e0b",
    secondaryColor: "#ea580c",
    accentColor: "#fbbf24",
    gradient: "(245, 158, 11), rgb(234, 88, 12)",
  },
];



// loop for looping over navLinks
for (let i = 0; i < navLinks.length; i++) {
  //to loop over the links
  navLinks[i].addEventListener("click", function (e) {
    for (let j = 0; j < navLinks.length; j++) {
      //to loop over the links again to remove active links from them
      navLinks[j].classList.remove("active");
    }
    e.target.classList.add("active"); //after all active has been removed , add the active to the targeted only
  });
}

// loop for looping over fonts
for (let i = 0; i < fontBtns.length; i++) {
  // event on each font card to change the font of the body depending on the clicked card
  fontBtns[i].addEventListener("click", function (e) {
    changeFontAndCardColor(e.target);
  });

  // event on reset btn to return to the default font and default colors
  //  and highlight the default font card
  resetSettingsBtn.addEventListener("click", function () {
    resetSettings(i);
  });
}

//loop to loop over portfolio filters
for (let i = 0; i < portfolioFilter.length; i++) {
  portfolioFilter[i].addEventListener("click", function (e) {
    handleNavClick(e.target);
    switchSectionContent(e.target);
  });
}

// function to change the document mode from the nav button
function changeThemeMode() {
  if (htmlTag.classList.contains("dark")) {
    htmlTag.classList.toggle("light");
    htmlTag.classList.remove("dark");
  } else {
    htmlTag.classList.toggle("dark");
  }
}

// function to loop over the btns again and remove all the highlight from all of them
//  and add highlight on the clicked only
// and change the font of the body depending on the bs-data-font on the clicked btn
function changeFontAndCardColor(element) {
  for (let j = 0; j < fontBtns.length; j++) {
    //to loop over the links again to return every class to the default
    fontBtns[j].classList.remove(
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
      "active"
    );
    fontBtns[j].classList.add("border-slate-200", "dark:border-slate-700");
  }
  element.classList.add(
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
    "active"
  );
  element.classList.remove("border-slate-200", "dark:border-slate-700");

  const font = element.dataset.font;
  bodyTag.style.fontFamily = font;
}

// function to make the sidebar visable when click on the gear icon
function changeSidebarVisabillity() {
  sideBar.classList.replace("translate-x-full", "translate-x-0");
  gearBtn.style.right = "20rem";
  sideBar.removeAttribute("aria-hidden");
}

// function to hide the sidebar when click on the x button
function closeSidebar() {
  sideBar.classList.replace("translate-x-0", "translate-x-full");
  gearBtn.style.right = "0px";
  sideBar.setAttribute("aria-hidden", "true");
}

// function to add the color circles in the HTML file to avoid repeating the code in html
// and change the whole html colors depending on the clicked color circle
function changeColorTheme() {
  let box = "";
  for (let btn of colorBtns) {
    box += `<button class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110
   border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="${btn.title}" data-primary="${btn.primaryColor}" 
  data-secondary="${btn.secondaryColor}"  data-accent="${btn.secondaryColor}" style="background: linear-gradient(135deg, rgb${btn.gradient});"></button>`;
  }
  themeContainer.innerHTML = box;
  linkColorBtnToHTML(themeContainer);
}

// function that selects the color circles again after they were put into the HTML
// and loop over these circles
// and change the colors of the html depending on which color circle clicked
function linkColorBtnToHTML(container) {
  const buttons = container.querySelectorAll("button");
  for (const btn of buttons) {
    btn.addEventListener("click", function (e) {
      htmlTag.style.setProperty("--color-primary", e.target.dataset.primary);
      htmlTag.style.setProperty(
        "--color-secondary",
        e.target.dataset.secondary
      );
      htmlTag.style.setProperty("--color-accent", e.target.dataset.accent);
    });
  }
}

// function that removes all highlight from the font btns and add it to the second element
// and change the html color to purple
// and close the sidebar
function resetSettings(index) {
  fontBtns[index].classList.remove(
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
    "active"
  );
  fontBtns[index].classList.add("border-slate-200", "dark:border-slate-700");
  fontBtns[1].classList.add(
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
    "active"
  );
  fontBtns[1].classList.remove("border-slate-200", "dark:border-slate-700");

  htmlTag.style.setProperty("--color-primary", "#6366f1");
  htmlTag.style.setProperty("--color-secondary", "#8b5cf6");
  htmlTag.style.setProperty("--color-accent", "#a855f7");
  bodyTag.style.fontFamily = "Tajawal, sans-serif";
  closeSidebar();
}

// function to change the style of the nav and tab btn when clicked on
function handleNavClick(element) {
  for (let j = 0; j < portfolioFilter.length; j++) {
    portfolioFilter[j].classList.remove(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50"
    );
    portfolioFilter[j].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700"
    );
  }
  element.classList.add(
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "hover:shadow-lg",
    "hover:shadow-primary/50"
  );
  element.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "border",
    "border-slate-300",
    "dark:border-slate-700",
    "hover:bg-slate-100",
    "dark:hover:bg-slate-700"
  );
}

//
function switchSectionContent(element) {
  const filter = element.dataset.filter;
  for (const card of portfolioCards) {
    // switch (element.dataset.filter) {
    //   case "all":
    //     portfolioCards[
    //       i
    //     ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`;

    //     break;

    //   case "web":
    //     if (portfolioCards[i].dataset.category === "web") {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`;
    //     } else {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;`;
    //     }
    //     break;

    //   case "app":
    //     if (portfolioCards[i].dataset.category === "app") {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`;
    //     } else {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;`;
    //     }
    //     break;

    //   case "design":
    //     if (portfolioCards[i].dataset.category === "design") {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`;
    //     } else {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;`;
    //     }
    //     break;

    //   case "ecommerce":
    //     if (portfolioCards[i].dataset.category === "ecommerce") {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`;
    //     } else {
    //       portfolioCards[
    //         i
    //       ].style.cssText = `transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;`;
    //     }
    //     break;
    // }

    const category= card.dataset.category;
    const showCards= filter==="all" || filter===category

    // better option to minimise the code
    if(showCards){
      card.style.display="block";
      setTimeout(function(){
        card.style.cssText+=`transition: opacity 0.9s, transform 0.9s;
          opacity: 1;
          transform: scale(1);`
      }),10
    }else{
       card.style.display="none";
      setTimeout(function(){
        card.style.cssText+=`transition: opacity 0.9s, transform 0.9s;
        opacity: 0;
        transform: scale(0.85);`
      }),300
    }
  }
}

// called function to display the color circles
changeColorTheme();

gearBtn.addEventListener("click", changeSidebarVisabillity);

themeBtn.addEventListener("click", changeThemeMode);

closeBtnSidebar.addEventListener("click", closeSidebar);
