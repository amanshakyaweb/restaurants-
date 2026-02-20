let count=0;
function addToCart(){
 count++;
 document.getElementById("count").innerText=count;
}
function toggleMode(){
 document.body.classList.toggle("light");
}
window.addEventListener("scroll",()=>{
 document.querySelectorAll(".reveal").forEach(el=>{
  if(el.getBoundingClientRect().top < window.innerHeight-50)
   el.classList.add("active");
 });
});


let cart=[];
let total=0;

function addToCart(){
 total+=10;
 document.getElementById("count").innerText=cart.length+1;
 cart.push(10);
}

document.querySelector(".cart").onclick=()=>{
 document.getElementById("cartModal").style.display="flex";
 document.getElementById("cartItems").innerHTML=
 cart.map((_,i)=>`<p>Item ${i+1} - $10</p>`).join("");
 document.getElementById("totalPrice").innerText=cart.length*10;
}

function closeCart(){
 document.getElementById("cartModal").style.display="none";
}

function openCheckout(){
 document.getElementById("checkout").style.display="flex";
}

function closeCheckout(){
 document.getElementById("checkout").style.display="none";
}

document.getElementById("hallType").onchange=e=>{
 document.getElementById("hallPrice").innerText=e.target.value;
}

/* REVIEW SLIDER */
let pos=0;
setInterval(()=>{
 pos+=220;
 if(pos>1200)pos=0;
 document.getElementById("reviewSlider").style.transform=`translateX(-${pos}px)`;
},3000);




/* ================= GLOBAL ================= */
let user = JSON.parse(localStorage.getItem("user"));
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let revenue = orders.reduce((a,b)=>a+b.total,0);

/* ================= AUTH ================= */
function openAuth(){
 document.getElementById("authModal").style.display="flex";
}
function toggleAuth(){
 let name=document.getElementById("authName");
 let title=document.getElementById("authTitle");
 name.style.display = name.style.display==="none"?"block":"none";
 title.innerText = title.innerText==="Login"?"Signup":"Login";
}
function submitAuth(){
 let email=document.getElementById("authEmail").value;
 user={email};
 localStorage.setItem("user",JSON.stringify(user));
 toast("Login Successful");
 document.getElementById("authModal").style.display="none";
}

/* ================= CART & ORDER ================= */
function openCheckout(){
 document.getElementById("checkout").style.display="flex";
}
document.querySelector("#checkout form").onsubmit=e=>{
 e.preventDefault();
 let total=cart.length*10;
 let id=Math.floor(Math.random()*9999);
 orders.push({id,total});
 localStorage.setItem("orders",JSON.stringify(orders));
 document.getElementById("checkout").style.display="none";
 document.getElementById("success").style.display="flex";
 document.getElementById("orderId").innerText=id;
 document.getElementById("orderTotal").innerText=total;
 updateAdmin();
}

/* ================= ADMIN ================= */
function updateAdmin(){
 document.getElementById("adminOrders").innerText=orders.length;
 document.getElementById("adminRevenue").innerText=
 orders.reduce((a,b)=>a+b.total,0);
}

/* ================= TOAST ================= */
function toast(msg){
 let t=document.getElementById("toast");
 t.innerText=msg;
 t.style.display="block";
 setTimeout(()=>t.style.display="none",2500);
}

function closeSuccess(){
 document.getElementById("success").style.display="none";
}

/* ================= AUTO ADMIN SHOW ================= */
if(user && user.email==="admin@suno.com"){
 document.getElementById("admin").style.display="block";
 updateAdmin();
}

function saveOrder(total){
 db.collection("orders").add({
  user: auth.currentUser.email,
  total: total,
  date: new Date()
 });
}




function login(email,password){
 auth.signInWithEmailAndPassword(email,password)
 .then(()=>toast("Login Success"))
 .catch(e=>toast(e.message));
}

function signup(email,password){
 auth.createUserWithEmailAndPassword(email,password)
 .then(()=>toast("Account Created"))
 .catch(e=>toast(e.message));
}


function saveBooking(name,date,hall,price){
 db.collection("bookings").add({
  name,date,hall,price
 });
 toast("Booking Confirmed");
}

var options = {
 key: "RAZORPAY_KEY",
 amount: total*100,
 currency: "INR",
 name: "SUNO Restaurant",
 handler: function(){
   saveOrder(total);
 }
};
new Razorpay(options).open();

