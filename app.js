const DEFAULT_PRODUCTS = [
 {id:1,name:"बासमती चामल",category:"खाद्यान्न",price:1800,offer:null,description:"दैनिक खानाका लागि गुणस्तरीय चामल",image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700"},
 {id:2,name:"खाने तेल",category:"किराना",price:320,offer:null,description:"खाना पकाउन प्रयोग हुने तेल",image:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700"},
 {id:3,name:"चिनी",category:"खाद्यान्न",price:110,offer:null,description:"दैनिक प्रयोगको चिनी",image:"https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=700"},
 {id:4,name:"चाउचाउ",category:"स्न्याक्स",price:25,offer:22,description:"स्वादिलो प्याकेट स्न्याक्स",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700"},
 {id:5,name:"बिस्कुट",category:"स्न्याक्स",price:30,offer:null,description:"चिया नास्ताका लागि",image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700"},
 {id:6,name:"फेस क्रिम",category:"कस्मेटिक",price:250,offer:null,description:"दैनिक छाला हेरचाह",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
 {id:7,name:"स्याम्पु",category:"व्यक्तिगत हेरचाह",price:180,offer:null,description:"कपाल सफा र मुलायम राख्न",image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700"},
 {id:8,name:"लिपस्टिक",category:"कस्मेटिक",price:350,offer:299,description:"आकर्षक मेकअप सामग्री",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700"},
 {id:9,name:"साबुन",category:"व्यक्तिगत हेरचाह",price:55,offer:null,description:"दैनिक सरसफाइका लागि",image:"https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=700"},
 {id:10,name:"दाल",category:"खाद्यान्न",price:190,offer:null,description:"पोषिलो दैनिक खाद्यान्न",image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=700"},
 {id:11,name:"चिया पत्ती",category:"किराना",price:160,offer:null,description:"चियाको स्वादका लागि",image:"https://images.unsplash.com/photo-1544787219-7f47inna?auto=format&w=700"},
 {id:12,name:"कम्प्याक्ट पाउडर",category:"कस्मेटिक",price:420,offer:null,description:"मेकअप सामग्री",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"}
];
const STORAGE_KEY="maideb_products_v1";
let products=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null")||DEFAULT_PRODUCTS;
let activeCategory="सबै";
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(products));render();renderInventory()}
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const q=$("search").value.trim().toLowerCase();
 const list=products.filter(p=>(activeCategory==="सबै"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.description||""}`).toLowerCase().includes(q));
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card">${p.offer?'<span class="offer-badge">SPECIAL OFFER</span>':""}<div class="product-image"><img src="${safe(p.image||"")}" alt="${safe(p.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML='<span>Product Photo</span>'"></div><div class="product-info"><span class="tag">${safe(p.category)}</span><h3>${safe(p.name)}</h3><div class="desc">${safe(p.description||"")}</div><div class="price-row"><span class="price">रु. ${Number(p.offer||p.price).toLocaleString("en-IN")}</span>${p.offer?`<span class="old-price">रु. ${Number(p.price).toLocaleString("en-IN")}</span>`:""}</div></div></article>`).join("");
 $("empty").classList.toggle("hidden",list.length>0);$("year").textContent=new Date().getFullYear();
}
function renderInventory(){
 $("totalCount").textContent=products.length;$("offerCount").textContent=products.filter(p=>p.offer).length;
 $("inventory").innerHTML=products.map(p=>`<div class="inventory-row"><img src="${safe(p.image||"")}" onerror="this.style.visibility='hidden'"><div class="inv-name">${safe(p.name)}<small>${safe(p.category)} · रु. ${p.price}${p.offer?` · अफर रु. ${p.offer}`:""}</small></div><button class="edit-btn" data-edit="${p.id}">Edit</button><button class="delete-btn" data-delete="${p.id}">Delete</button></div>`).join("")||"<p>अहिलेसम्म सामान थपिएको छैन।</p>";
}
function show(id){$(id).classList.remove("hidden")}function hide(id){$(id).classList.add("hidden")}
$("categories").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".categories button").forEach(x=>x.classList.toggle("active",x===b));render()});
$("search").addEventListener("input",render);
$("adminOpen").onclick=()=>show("loginModal");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>hide(b.dataset.close));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)hide(m.id)}));
$("loginForm").onsubmit=e=>{e.preventDefault();if($("password").value===localStorage.getItem("maideb_admin_password")||$("password").value==="ChangeMe123!"){hide("loginModal");show("adminModal");$("loginError").textContent="";$("password").value="";renderInventory()}else{$("loginError").textContent="पासवर्ड मिलेन। पुनः प्रयास गर्नुहोस्।"}};
$("logout").onclick=()=>hide("adminModal");
$("productForm").onsubmit=e=>{e.preventDefault();const id=$("editId").value;const p={id:id?Number(id):Date.now(),name:$("pName").value.trim(),category:$("pCategory").value,price:Number($("pPrice").value),offer:$("pOffer").value?Number($("pOffer").value):null,image:$("pImage").value.trim(),description:$("pDescription").value.trim()};if(!p.name||p.price<0)return;if(p.offer!==null&&p.offer>=p.price){alert("अफर मूल्य सामान्य मूल्यभन्दा कम हुनुपर्छ।");return}if(id)products=products.map(x=>x.id===Number(id)?p:x);else products.unshift(p);save();resetForm()};
function resetForm(){$("productForm").reset();$("editId").value="";$("formTitle").textContent="नयाँ सामान थप्नुहोस्";$("saveProduct").textContent="सामान सेभ गर्नुहोस्"}
$("cancelEdit").onclick=resetForm;
$("inventory").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const p=products.find(x=>x.id===Number(edit.dataset.edit));$("editId").value=p.id;$("pName").value=p.name;$("pCategory").value=p.category;$("pPrice").value=p.price;$("pOffer").value=p.offer??"";$("pImage").value=p.image||"";$("pDescription").value=p.description||"";$("formTitle").textContent="सामान सम्पादन गर्नुहोस्";$("saveProduct").textContent="परिवर्तन सेभ गर्नुहोस्";$("productForm").scrollIntoView({behavior:"smooth"})}if(del&&confirm("यो सामान हटाउने हो?")){products=products.filter(x=>x.id!==Number(del.dataset.delete));save();if($("editId").value===del.dataset.delete)resetForm()}});
render();