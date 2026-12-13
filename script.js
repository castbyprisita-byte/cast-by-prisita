// IMPORTANT: Replace this with your WhatsApp number in international format.
// India example: 919876543210 (country code 91, no +, spaces or leading zero).
const WHATSAPP_NUMBER = "918486217988";

// Replace these starter products, prices and image URLs with your real CBP catalogue.
const products = [
{
  id:1,
  name:"Starfish Tray",
  category:"Trays",
  price:199,
  tag:"Best Seller",
  description:"Handmade starfish decorative tray, perfect for coastal-inspired home decor, gifting and styling your space.",
  images:["image/Starfish.jpeg","image/Starfish1.jpeg"],
  alt:"Handmade starfish-shaped decorative tray by Cast By Prisita"
},  {id:2,name:"Fluted Concrete Lidded Jar",category:"Jars",price:199,tag:"Minimal Elegance",description:"A timeless concrete jar with elegant fluted details, perfect for adding a touch of charm to your space.",images:["image/Bigjar1.jpeg","image/Bigjar2.jpeg"]},
  {id:3,name:"Ginkgo Leaf Tray",category:"Trays",price:249,tag:"Handmade",description:"A little nature-inspired accent for your space.",images:["image/Gingko-tray1.jpeg","image/Gingko-tray2.jpeg","image/Gingko-tray3.jpeg"]},
  {id:4,name:"Braided Candle Holder Pack of 2",category:"Candle holders",price:199,tag:"Artisanal Touch",description:"A beautifully braided design that brings a unique handmade charm to your space.",images:["image/ribbed.jpeg","image/ribbed1.jpeg","image/ribbed2.jpeg"]},
  {id:5,name:"Bubble Coaster",category:"Coasters",price:179,tag:"Minimal detail",description:"A playful handmade detail for your table.",images:["image/Bubblecoaster.jpeg","image/Bubblecoaster1.jpeg"]},
  {id:6,name:"Wax Melts",category:"Wax melts",price:219,tag:"Gift idea",description:"Fragrant little melts for a cosy atmosphere.",images:["image/Waxmelts1.jpeg","image/Waxmelts2.jpeg"]},
  {id:7,name:"Oval Trinket Tray",category:"Trays",price:199,tag:"Made to order",description:"A lovely resting place for your everyday essentials.",images:["image/Ovaltray.jpeg","image/Ovaltray1.jpeg","image/Ovaltray2.jpeg"]},
  {id:8,name:"Daisy Candle Pack of 5",category:"Candles",price:229,tag:"Small-batch",description:"PURE SOY WAX, A sweet floral touch, handmade with care.",images:["image/Daisy.jpeg","image/Daisy1.jpeg","image/Daisy2.jpeg"]},
{id:9,name:"Lotus Candle Holder Pack of 2",category:"Candle holders",price:209,tag:"Customers Favorites", description: "An elegant lotus-inspired accent to add a touch of charm to your space.", images:["image/lotus1.jpeg","image/lotus2.jpeg","image/lotus3.jpeg"]},
{id:10,name:"Ribbed Jar",category:"Jars",price:189,tag:"Minimal Elegance",description:"A stylish ribbed design that adds a touch of elegance to any corner.",images:["image/Jar.jpeg"]},
{id:11,name:"Round Candle Holder Pack of 2",category:"Candle holders",price:189,tag:"A simple yet elegant accent to create a warm and cosy ambience.",images:["image/Round.jpeg","image/Round1.jpeg","image/Round2.jpeg"]},
{id:12,name:"Cloud Tray",category:"Trays",price:189,tag:"Dreamy Favourite",description:"A dreamy little tray to add a soft and playful touch to your space",images:["image/Cloud.jpeg","image/Cloud2.jpeg"]},
{id:13,name:"Elegant Vase",category:"Vase",price:249,tag:"Elegant Accent",description:"A minimal vase that brings effortless elegance to your favourite corner.",images:["image/vase.jpeg","image/vase1.jpeg","image/vase2.jpeg"]},
{id:14,name:"Custom Bubble Coaster",category:"Customised",price:249,tag:"Customisable",description:"Personalised bubble coasters, thoughtfully handmade to match your style.",images:["image/1.jpeg","image/2.jpeg","image/3.jpeg","image/4.jpeg","image/5.jpeg","image/6.jpeg","image/7.jpeg"]},
{id:15,name:"DIY Paint KIT",category:"DIY Kits",price:189,tag:"Get Creative",description:"A fun little kit to unleash your creativity and add your personal touch.",images:["image/Diy.jpeg"]},
{id:16,name:"Heart Tray",category:"Trays",price:289,tag:"Limited Edition",description:"Valentine’s Day, wedding and return gift products.",images:["image/Heart Tray.jpeg"]},
];
const customPourItems = [
  {productName:"StarFish Tray", pourPrice:89, totalPrice:288},
  {productName:"Fluted Concrete Lidded Jar", pourPrice:99, totalPrice:298},
  {productName:"Braided Candle Holder Pack of 2", pourPrice:69, totalPrice:268},
  {productName:"Lotus Candle Holder Pack of 2", pourPrice:89, totalPrice:298},
  {productName:"Ribbed Jar", pourPrice:89, totalPrice:278},
  {productName:"Round Candle Holder Pack of 2", pourPrice:69, totalPrice:258},
  {productName:"Heart Tray", pourPrice:99, totalPrice:388}
];

let selectedPourItem = null;

const pourProducts = document.getElementById("pour-products");
const pourFragrance = document.getElementById("pourFragrance");
const pourColour = document.getElementById("pourColour");
const pourPrice = document.getElementById("pourPrice");
const pourAddButton = document.getElementById("pourAddButton");

pourProducts.innerHTML = customPourItems.map((item, index) => {
  const product = products.find(p => p.name === item.productName);
  const photo = product?.images?.[0] || product?.image || "";

  return `
    <button type="button" class="pour-product-card" data-pour-index="${index}">
      ${photo ? `<img src="${photo}" alt="${item.productName}">` : ""}
      <span>${item.productName}</span>
      <strong>₹${item.totalPrice}</strong>
    </button>
  `;
}).join("");

pourProducts.querySelectorAll(".pour-product-card").forEach(button => {
  button.addEventListener("click", () => {
    selectedPourItem = customPourItems[Number(button.dataset.pourIndex)];

    pourProducts.querySelectorAll(".pour-product-card").forEach(card => {
      card.classList.remove("selected");
    });

    button.classList.add("selected");
    pourPrice.textContent = "₹" + selectedPourItem.totalPrice;
    updatePourButton();
  });
});

function updatePourButton() {
  pourAddButton.disabled = !(
    selectedPourItem &&
    pourFragrance.value &&
    pourColour.value
  );
}
pourAddButton.addEventListener("click", () => {
  if (!selectedPourItem || !pourFragrance.value || !pourColour.value) {
    return;
  }

  const customItem = {
    id: Date.now(),
    name: selectedPourItem.productName +
      " - " + pourFragrance.value +
      " - " + pourColour.value,
    price: selectedPourItem.totalPrice,
    qty: 1
  };

  cart.push(customItem);
  updateCart();
  openCart();
});
pourFragrance.addEventListener("change", updatePourButton);
pourColour.addEventListener("change", updatePourButton);

let cart = [];
let activeCategory = "All";
const productGrid = document.getElementById("productGrid");

function money(amount){ return "₹" + amount.toLocaleString("en-IN"); }
function renderProducts(){
  const visible = activeCategory === "All"
    ? products
    : products.filter(p => p.category === activeCategory);

  productGrid.innerHTML = visible.map(p => {
    const photos = p.images || [p.image];
    const imageAlt = p.alt || (p.name + " handmade by Cast By Prisita");

    return `
      <article class="product-card">
        <div class="product-image">
<img src="${photos[0]}" alt="${imageAlt}" loading="lazy">         <span class="product-tag">${p.tag}</span>
          ${photos.length > 1 ? `
            <button class="gallery-next" type="button">❯</button>
            <span class="gallery-count">1 / ${photos.length}</span>
          ` : ""}
        </div>
        <div class="product-info">
          <div>
            <h3>${p.name}</h3>
            <p>${p.description}</p>
          </div>
          <span class="product-price">${money(p.price)}</span>
        </div>
        <button class="add-button" data-add="${p.id}">Add to bag +</button>
      </article>`;
  }).join("");

  productGrid.querySelectorAll(".product-card").forEach(card => {
    const productName = card.querySelector("h3").textContent;
    const product = visible.find(p => p.name === productName);
    const photos = product.images || [product.image];
    const img = card.querySelector(".product-image img");
    const next = card.querySelector(".gallery-next");
    const count = card.querySelector(".gallery-count");

    if (!next) return;

    let current = 0;

    function showNext() {
      current = (current + 1) % photos.length;
      img.src = photos[current];
      count.textContent = `${current + 1} / ${photos.length}`;
    }

    next.addEventListener("click", showNext);

    let startX = 0;
    img.addEventListener("touchstart", e => {
      startX = e.touches[0].clientX;
    });

    img.addEventListener("touchend", e => {
      const difference = e.changedTouches[0].clientX - startX;
      if (difference < -40) showNext();
      if (difference > 40) {
        current = (current - 1 + photos.length) % photos.length;
        img.src = photos[current];
        count.textContent = `${current + 1} / ${photos.length}`;
      }
    });
  });
}
function updateCart(){
  document.getElementById("cartCount").textContent = cart.reduce((n,item)=>n+item.qty,0);
  const list = document.getElementById("cartItems");
  if(!cart.length){list.innerHTML='<p class="empty-cart">Your bag is waiting for something lovely.</p>';}
  else{
    list.innerHTML = cart.map(item=>`<div class="cart-line"><div><strong>${item.name}</strong><small>${money(item.price)} each</small></div><div class="quantity"><button data-minus="${item.id}" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-plus="${item.id}" aria-label="Increase quantity">+</button></div></div>`).join("");
  }
  document.getElementById("cartTotal").textContent = money(cart.reduce((n,item)=>n+item.price*item.qty,0));
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
function whatsapp(message){
  if(WHATSAPP_NUMBER.includes("X")){alert("Please add your WhatsApp number in script.js first.");return;}
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
productGrid.addEventListener("click",e=>{
  const id = Number(e.target.dataset.add);
  if(!id)return;
  const p = products.find(item=>item.id===id);
  const existing = cart.find(item=>item.id===id);
  existing ? existing.qty++ : cart.push({...p,qty:1});
  updateCart();
});
document.getElementById("filters").addEventListener("click",e=>{
  if(!e.target.matches("[data-category]"))return;
  activeCategory=e.target.dataset.category;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===e.target));
  renderProducts();
});
document.getElementById("cartItems").addEventListener("click",e=>{
  const plus=Number(e.target.dataset.plus), minus=Number(e.target.dataset.minus);
  if(plus){cart.find(i=>i.id===plus).qty++;}
  if(minus){const item=cart.find(i=>i.id===minus);item.qty--;if(item.qty<=0)cart=cart.filter(i=>i.id!==minus);}
  updateCart();
});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Your bag is empty. Add a product first.");return;}
  const lines=cart.map(i=>`• ${i.name} x ${i.qty} = ${money(i.price*i.qty)}`).join("\n");
  const total=cart.reduce((n,i)=>n+i.price*i.qty,0);
  whatsapp(`Hello Cast By Prisita! I'd like to place an order:\n\n${lines}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery charges and payment details.`);
});
document.getElementById("customForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  whatsapp(`Hello Cast By Prisita! I'd like to enquire about a custom order.\nName: ${data.get("name")}\nIdea: ${data.get("idea")}\nQuantity: ${data.get("quantity")||"Not specified"}`);
});
document.getElementById("contactWhatsApp").addEventListener("click",e=>{
  e.preventDefault();whatsapp("Hello Cast By Prisita! I'd like to know more about your products.");
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("show"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

bgMusic.volume = 0.2;

musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicToggle.textContent = "♫ Pause Music";
    } catch (error) {
      console.error("Music error:", error);
      musicToggle.textContent = "♫ Music Error";
      alert("Music file play nahi ho rahi. File path ya format check karna hoga.");
    }
  } else {
    bgMusic.pause();
    musicToggle.textContent = "♫ Play Music";
  }
});