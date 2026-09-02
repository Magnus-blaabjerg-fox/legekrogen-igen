import { fetchProducts } from "../api/fetchProducts.js";

const data = await fetchProducts();

export function productList() {
  const productcontainer = document.querySelector(".cardcontainer");

  if (productcontainer) {
    const recommendedProducts = data.filter((p) => p.recommended === true);

    recommendedProducts.forEach((p) => {
      const productID = p._id;

      productcontainer.insertAdjacentHTML(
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

