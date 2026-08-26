export function header() {
  let header = document.querySelector(".header");

  

  header.insertAdjacentHTML(
    "beforeend",
    `
        <div class="fri-fragt">
        <div class="content fragt-placement">
          <i class="fa-solid fa-truck"></i>
          <p>Fri fragt ved køb over 499,-</p>
        </div>
      </div>
      <div class="bcc-header-color">
        <nav class="mainNav content">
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
              <a href="#product" class="link">Legetøj</a>
            </li>
            <li class="mainNav-item">
              <a href="#favorit" class="link">Månedens favorit</a>
            </li>
            <li class="mainNav-item">
              <a href="#kundeklub" class="link">Kundeklub</a>
            </li>
          </ul>
        </nav>
      </div>`,
  );
}
