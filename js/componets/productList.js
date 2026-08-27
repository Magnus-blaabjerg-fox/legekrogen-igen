import { fetchProducts } from "../api/fetchProducts.js";

const data = await fetchProducts();

export function productList() {
  const productcontainer = document.querySelector(".productcards");

  if (productcontainer) {
    data.forEach((p) => {
      const productID = p._id;
      productcontainer.insertAdjacentHTML(
        "beforeend",
        `
        

      <div class="productcard">
      <img src="${p.image}"></div>
        `,
      );
    });
  }
}
