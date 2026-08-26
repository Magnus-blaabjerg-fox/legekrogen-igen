export function header() {
  let header = document.querySelector(".header");

  header.insertAdjacentHTML(
    "beforeend",
    `
        <div class="fri-fragt">
        <div class="content fragt-placement">
          <img src="assets/icons/truck-solid.svg" alt="truck" />
          <p>Fri fragt ved køb over 499,-</p>
        </div>
      </div>
      <div class="bcc-header-color">
        <nav class="mainNav content">
          <a href="index.html" class="header-logo"
            ><img src="assets/logo/legekrogen_logo.png" alt="logo"
          /></a>
          <div class="burgermenu">
            <img src="assets/icons/bars-solid.svg" alt="bars" class="bars" />
            <img src="assets/icons/xmark-solid.svg" alt="X" class="hide-bars" />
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
