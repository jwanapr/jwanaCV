 const filterButtons = document.querySelectorAll(".filter-btns button");
    const workItems = document.querySelectorAll(".work-item");

    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        // إزالة التفعيل السابق
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        workItems.forEach(item => {
          if (filter === "all" || item.getAttribute("data-category") === filter) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
        });
      });
    });


    // rokon
    
  const images = document.querySelectorAll('.photo-work img');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // حتى ما يعيد الأنيميشن كل مرة
      }
    });
  }, {
    threshold: 0.2 // يظهر لما يكون 20% من العنصر ظاهر
  });

  images.forEach(img => observer.observe(img));

 // rokon


 //scrol
let indicator = document.querySelector(".page-indicator");
let top_btn = document.querySelector(".top");

window.onscroll = function() {
  let top = window.scrollY || document.body.scrollTop || document.documentElement.scrollTop;
// add class show 
  if (top > 100) {
    indicator.classList.add("show");
  } else {
    indicator.classList.remove("show");
  }
//scroll
const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
const scrolled = ((top/height)*100)*3.6;
 //كل مننزل يتغير ال deg
 indicator.style.background = `conic-gradient(#7aecab ${scrolled}deg, #e1e1e1 0deg)`;
};
//top icon
top_btn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
  };

 //scrol