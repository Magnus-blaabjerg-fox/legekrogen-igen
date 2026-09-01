export function header() {
  const headers = document.querySelector(".header");

  headers.insertAdjacentHTML(
    "beforeend",
    `
        
        <div class=" fragt-placement">
          
<p><i class="fa-solid fa-truck"></i> Fri fragt ved køb over 499,-</p>
        </div>
      
      <div class="bcc-header-color">
        <nav class="mainNav ">
          <a href="index.html" class="header-logo"
            ><img src="assets/logo/legekrogen_logo.png" alt="logo"
          /></a>
          <div class="burger">
            <div class="bar"></div>
            <div class="bar"></div>
            <div class="bar"></div>
        </div>

          <ul class="mainNav-ul">
            <li class="mainNav-item">
              <a href="producter.html" class="link">Producter</a>
            </li>
            <li class="mainNav-item">
              <a href="index.html" class="link">FAQ</a>
            </li>
            <li class="mainNav-item">
              <a href="index.html" class="link">Kundeklubben</a>
            </li>
          </ul>
        </nav>
      </div>`,
  );
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".mainNav-ul");
  const links = document.querySelectorAll(".mainNav-ul a");
  const bars = document.querySelectorAll(".bar");

  burger.addEventListener("click", () => {
    nav.classList.toggle("show");
    bars.forEach((bar) => {
      bar.classList.toggle("active");
    });
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");
      bars.forEach((bar) => {
        bar.classList.remove("active");
      });
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      nav.classList.remove("show");
      bars.forEach((bar) => {
        bar.classList.remove("active");
      });
    }
  });
}

export function footer() {
  const footers = document.querySelector(".footer");
  footers.insertAdjacentHTML(
    "beforeend",
    `
    <div class="footer-content ">
        <div class="kundeservice">
          <h2 class="kontakt-h2">Kundeservice</h2>
          <p class="footer-kontakt"><i class="fa-regular fa-envelope"></i> kontakt@legekrogen.dk</p>
          <p class="footer-kontakt"><i class="fa-solid fa-phone"></i> +45 23 45 67 89</p>
        </div>
        <div class="follow-os">
          <h1 class="follow-h1">Følg os</h1>
          <div class="svger">
            <a href="index.html"
              ><img
                src="assets/icons/icons8-facebook-24.svg"
                alt="face"
                class="footer-svger"
            /></a>
            <a href="index.html"
              ><img
                src="assets/icons/icons8-instagram-24.svg"
                alt="insta"
                class="footer-svger"
            /></a>
          </div>
        </div>
      
      </div>
    `,
  );
}

export function kontakt() {
  const kontakts = document.querySelector(".kontakt");
  kontakts.insertAdjacentHTML(
    "beforeend",
    `
    <div class="kontakt-holder">
          <p class="kontakt-form-p">
            Kunne du også tænke dig at blive <br />
            medlem af vores
          </p>
          <h2 class="kontakt-form-h2">Kundeklub?</h2>
          <button><a href="index.html">BLIV MEDLEM NU!</a></button>
        </div>
    `,
  );
}