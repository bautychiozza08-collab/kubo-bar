// =========================
// KUBO BAR EXPERIENCE
// =========================

// NAVBAR SCROLL

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(0,0,0,.75)";

        navbar.style.backdropFilter =
        "blur(20px)";

    }else{

        navbar.style.background =
        "rgba(0,0,0,.25)";

    }

});

// =========================
// REVEAL ANIMATION
// =========================

const observer = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:.15
}

);

document
.querySelectorAll(
".menu-card, .drink-card, .hours-box div"
)
.forEach(el=>observer.observe(el));

// =========================
// RED GLOW FOLLOW
// =========================

const glow =
document.querySelector(".red-glow");

document.addEventListener(
"mousemove",
(e)=>{

    glow.style.left =
    e.clientX - 250 + "px";

    glow.style.top =
    e.clientY - 250 + "px";

}
);

// =========================
// HERO PARALLAX
// =========================

const hero =
document.querySelector(".hero");

window.addEventListener(
"mousemove",
(e)=>{

    const x =
    (window.innerWidth/2 - e.clientX)
    / 60;

    const y =
    (window.innerHeight/2 - e.clientY)
    / 60;

    hero.style.transform =
    `translate(${x}px, ${y}px)`;

}
);

// =========================
// SMOOTH LINKS
// =========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// =========================
// INTRO ANIMATION
// =========================

window.addEventListener(
"load",
()=>{

    document.body.classList.add(
    "loaded"
    );

});
// =========================
// KUBO PORTAL NAVIGATION
// =========================

document.querySelectorAll("nav a, .hero-buttons a").forEach(link => {
  link.addEventListener("click", function(e){
    const url = this.getAttribute("href");

    if(!url || url.startsWith("http") || url.startsWith("#")){
      return;
    }

    e.preventDefault();

    const portal = document.createElement("div");
    portal.className = "kubo-page-transition";
    document.body.appendChild(portal);

    setTimeout(() => {
      window.location.href = url;
    }, 1050);
  });
});
// =========================
// KUBO ASSISTANT CALCULATOR
// =========================

function changeQty(button, amount){
  const controls = button.parentElement;
  const number = controls.querySelector("span");

  let value = Number(number.textContent);
  value += amount;

  if(value < 0){
    value = 0;
  }

  number.textContent = value;

  updateNightTotal();
}

function updateNightTotal(){
  const items = document.querySelectorAll(".calc-item");

  let total = 0;
  let totalQty = 0;

  items.forEach(item => {
    const price = Number(item.dataset.price);
    const qty = Number(item.querySelector(".qty-controls span").textContent);

    total += price * qty;
    totalQty += qty;
  });

  const totalEl = document.getElementById("nightTotal");
  const adviceEl = document.getElementById("nightAdvice");

  if(totalEl){
    totalEl.textContent = "$" + total.toLocaleString("es-AR");
  }

  if(adviceEl){
    if(totalQty === 0){
      adviceEl.textContent = "Elegí algunos productos y te doy una recomendación.";
    }
    else if(total < 50000){
      adviceEl.textContent = "Plan tranqui: ideal para una previa o una salida corta.";
    }
    else if(total < 120000){
      adviceEl.textContent = "Buena elección: una noche completa con tragos y algo para compartir.";
    }
    else{
      adviceEl.textContent = "Experiencia Kubo completa: ideal para grupo, celebración o noche larga.";
    }
  }
}
// =========================
// KUBO ASSISTANT CART
// =========================

let kuboCart = JSON.parse(localStorage.getItem("kuboCart")) || [];

function saveKuboCart(){
  localStorage.setItem("kuboCart", JSON.stringify(kuboCart));
}

function formatMoney(value){
  return "$" + value.toLocaleString("es-AR");
}

function renderKuboCart(){
  const itemsBox = document.getElementById("assistantItems");
  const totalBox = document.getElementById("assistantTotal");

  if(!itemsBox || !totalBox) return;

  itemsBox.innerHTML = "";

  if(kuboCart.length === 0){
    itemsBox.innerHTML = `<p class="empty-cart">Tocá productos del menú para sumarlos.</p>`;
  }

  let total = 0;

  kuboCart.forEach((item, index) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "assistant-cart-item";

    div.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <small>${item.qty} x ${formatMoney(item.price)}</small>
      </div>

      <div class="cart-controls">
        <button onclick="updateCartQty(${index}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="updateCartQty(${index}, 1)">+</button>
        <button class="delete" onclick="deleteCartItem(${index})">×</button>
      </div>
    `;

    itemsBox.appendChild(div);
  });

  totalBox.textContent = formatMoney(total);
}

function addToKuboCart(name, price){
  const existing = kuboCart.find(item => item.name === name);

  if(existing){
    existing.qty++;
  }else{
    kuboCart.push({
      name,
      price,
      qty:1
    });
  }

  saveKuboCart();
  renderKuboCart();

  const panel = document.getElementById("assistantPanel");
  if(panel){
    panel.classList.add("active");
  }
}

function updateCartQty(index, amount){
  kuboCart[index].qty += amount;

  if(kuboCart[index].qty <= 0){
    kuboCart.splice(index,1);
  }

  saveKuboCart();
  renderKuboCart();
}

function deleteCartItem(index){
  kuboCart.splice(index,1);
  saveKuboCart();
  renderKuboCart();
}

function resetKuboCart(){
  kuboCart = [];
  saveKuboCart();
  renderKuboCart();
}

document.addEventListener("click", (e) => {
  const item = e.target.closest(".menu-line");

  if(!item) return;

  const name = item.querySelector("span")?.textContent.trim();
  const priceText = item.querySelector("strong")?.textContent || "0";
  const price = Number(priceText.replace(/\D/g, ""));

  if(!name || !price) return;

  addToKuboCart(name, price);

  item.classList.add("added");

  setTimeout(() => {
    item.classList.remove("added");
  }, 500);
});

window.addEventListener("load", () => {
  const toggle = document.getElementById("assistantToggle");
  const panel = document.getElementById("assistantPanel");
  const close = document.getElementById("assistantClose");
  const reset = document.getElementById("assistantReset");

  if(toggle && panel){
    toggle.addEventListener("click", () => {
      panel.classList.toggle("active");
    });
  }

  if(close && panel){
    close.addEventListener("click", () => {
      panel.classList.remove("active");
    });
  }

  if(reset){
    reset.addEventListener("click", resetKuboCart);
  }

  renderKuboCart();
});
function buildKuboOrder(){
  if(kuboCart.length === 0){
    alert("Todavía no agregaste productos a tu noche 🍸");
    return;
  }

  let total = 0;

  let message = "Hola Kubo 👋%0A%0A";
  message += "Quiero consultar por esta selección:%0A%0A";

  kuboCart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    message += `• ${item.qty} x ${item.name} - ${formatMoney(subtotal)}%0A`;
  });

  message += "%0A";
  message += `Total estimado: ${formatMoney(total)}%0A%0A`;
  message += "¿Me ayudan a confirmar disponibilidad o reservar?";

  window.open(
    `https://wa.me/5491130921900?text=${message}`,
    "_blank"
  );
}

window.addEventListener("load", () => {
  const orderBtn = document.getElementById("assistantOrder");

  if(orderBtn){
    orderBtn.addEventListener("click", buildKuboOrder);
  }
});