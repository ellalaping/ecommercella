// Product list
const products = [
  { id:1, name:"Totebag", price: 350 },
    { id:2, name:"Sport Shoes", price: 899},
    { id:3, name:"New Dress", price:290},
    { id:4, name:"Pencil Cases", price: 50},
    { id:5, name:"Beenie hat", price: 80},
    { id:6, name:"Toy Car Collection", price: 167},
    { id:7, name:"Pen Set", price: 23},
    { id:8, name:"Brand Bag", price: 599},
    { id:9, name:"Black T-shirt", price: 45},
    { id:10, name:"Highlighter Set", price: 33},

];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
