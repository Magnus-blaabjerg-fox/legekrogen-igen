import { fetchReviews } from "./api/fetchReviews.js";
import { fetchProducts } from "./api/fetchProducts.js";
import { fetchQuest } from "./api/fetchQuest.js";
import { header } from "./componets/header.js";

fetchReviews();
fetchProducts();
fetchQuest();

header();
