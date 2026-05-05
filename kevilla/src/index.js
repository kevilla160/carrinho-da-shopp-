import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("🛍️ Welcome to your Shopee Cart!");

// criar itens
const item1 = await createItem("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem("Hotwheels Lamborghini", 39.99, 3);

// adicionar itens
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// remover unidades
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// mostrar carrinho
await cartService.displayCart(myCart);

// total
await cartService.calculateTotal(myCart);