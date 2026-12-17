const foods = [
 {id:1,name:"雙胞胎",category:"經典小吃",area:"渡船頭老街",desc:"外層金黃酥脆、內裡柔軟帶有嚼勁，是認識八里老街時常見的傳統點心。",image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",keyword:"老街 油炸 點心"},
 {id:2,name:"孔雀蛤料理",category:"海鮮料理",area:"八里沿岸",desc:"孔雀蛤是八里常被提起的海鮮代表，可留意店家不同的蒜香、九層塔或熱炒料理方式。",image:"https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",keyword:"海鮮 蛤蜊 午餐"},
 {id:3,name:"花枝丸",category:"經典小吃",area:"渡船頭老街",desc:"外酥內Q的海味小吃，適合邊逛老街邊品嚐。",image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",keyword:"炸物 海味 小吃"},
 {id:4,name:"花生捲冰淇淋",category:"甜點冰品",area:"渡船頭老街",desc:"以潤餅皮包入刨花生糖與冰淇淋，鹹甜、冰涼與香氣交織的台灣傳統甜點。",image:"https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=900&q=80",keyword:"冰淇淋 花生 甜點"},
 {id:5,name:"蚵仔煎",category:"海鮮料理",area:"渡船頭老街",desc:"以鮮蚵、青菜與粉漿煎製，搭配醬汁，是台灣夜市與老街常見的庶民美食。",image:"https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=900&q=80",keyword:"鮮蚵 海鮮 小吃"},
 {id:6,name:"文旦柚",category:"在地農產",area:"八里農村",desc:"八里及觀音山一帶可認識季節性柚類農產；實際產季與販售資訊請以農家公告為準。",image:"https://images.unsplash.com/photo-1603052875302-d376b7c0638a?auto=format&fit=crop&w=900&q=80",keyword:"柚子 水果 農產"},
 {id:7,name:"柚香甜點",category:"甜點冰品",area:"八里周邊",desc:"以柚子果香延伸的季節甜點構想，造訪時可搜尋當季店家限定品項。",image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",keyword:"柚子 蛋糕 甜點"},
 {id:8,name:"左岸咖啡與輕食",category:"甜點冰品",area:"八里左岸",desc:"安排一段河岸休息時間，搭配咖啡、飲品或輕食，欣賞淡水河景。",image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",keyword:"咖啡 左岸 景觀"}
];
let activeCategory="全部";
let favorites=JSON.parse(localStorage.getItem("baliFavorites")||"[]");
const grid=document.getElementById("foodGrid");
const search=document.getElementById("searchInput");
function render(){
 const q=search.value.trim().toLowerCase();
 const list=foods.filter(f=>(activeCategory==="全部"||f.category===activeCategory)&&[f.name,f.category,f.area,f.desc,f.keyword].join(" ").toLowerCase().includes(q));
 document.getElementById("resultCount").textContent=`顯示 ${list.length} 個推薦項目`;
 grid.innerHTML=list.length?list.map(f=>`<article class="food-card" data-id="${f.id}"><div class="food-image"><img src="${f.image}" alt="${f.name}" loading="lazy"><span class="food-tag">${f.category}</span><button class="heart ${favorites.includes(f.id)?"saved":""}" data-fav="${f.id}" aria-label="收藏${f.name}">${favorites.includes(f.id)?"♥":"♡"}</button></div><div class="food-info"><h3>${f.name}</h3><p>${f.desc}</p><div class="food-meta"><span>${f.area}</span><span>探索詳情 ↗</span></div></div></article>`).join(""):`<p>找不到符合條件的項目，試試其他關鍵字。</p>`;
 document.querySelectorAll(".food-card").forEach(card=>card.addEventListener("click",e=>{if(e.target.closest(".heart"))return;showDetail(Number(card.dataset.id))}));
 document.querySelectorAll("[data-fav]").forEach(btn=>btn.addEventListener("click",e=>{e.stopPropagation();toggleFavorite(Number(btn.dataset.fav))}));
 renderFavorites();
}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("baliFavorites",JSON.stringify(favorites));render()}
function renderFavorites(){const selected=foods.filter(f=>favorites.includes(f.id));document.getElementById("favoriteOutput").innerHTML=selected.length?selected.map(f=>`<span class="favorite-chip">${f.name}</span>`).join(""):"目前還沒有收藏項目。"}
function showDetail(id){const f=foods.find(x=>x.id===id);document.getElementById("dialogContent").innerHTML=`<div class="dialog-body"><img src="${f.image}" alt="${f.name}"><div class="dialog-text"><span class="eyebrow dark">${f.category} · ${f.area}</span><h2>${f.name}</h2><p>${f.desc}</p><p>小提醒：此頁提供美食主題與區域探索資訊，並非店家即時營業清單。出發前請再次確認店家、地址、價格及營業時間。</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("新北市八里區 "+f.name)}">在 Google 地圖搜尋相關店家 ↗</a></div></div>`;document.getElementById("foodDialog").showModal()}
document.getElementById("dialogClose").addEventListener("click",()=>document.getElementById("foodDialog").close());
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
search.addEventListener("input",render);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
render();