import { fetchProducts } from "../api/fetchProducts.js";

const data = await fetchProducts();
export function productcardalle() {
  const productcardalle = document.querySelector(".cardcontaineralle");
  if (productcardalle) {
    data.forEach((p) => {
      const productID = p._id;

      productcardalle.insertAdjacentHTML(
        "beforeend",
        `
    <div class="productcard">
        <img src="${p.image}" alt="Legetøj">
        <div class="cardcontent">
         <h2>${p.title}</h2>
         <p class="productptag">${p.description}</p>
         <p class="productpriser">${p.price} kr</p> 
         </div>
         <button class="addToFavBtn" id="${p.id}">KØB</button>
    </div>
        `,
      );
    });
  }
}
