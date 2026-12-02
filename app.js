const splashScreen = document.querySelector("#splash-screen");
if (splashScreen) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finishSplash = () => {
    splashScreen.remove();
    document.documentElement.classList.remove("splash-active");
    document.body.classList.add("page-ready");
  };

  if (reduceMotion) {
    finishSplash();
  } else {
    document.documentElement.classList.add("splash-active");
    splashScreen.addEventListener("animationend", (event) => {
      if (event.target === splashScreen && event.animationName === "splash-exit") finishSplash();
    });
  }
} else {
  document.body.classList.add("page-ready");
}

const drinks = [
  {id:1,name:"晨光柚香",english:"SUNRISE POMELO",category:"fruit",categoryName:"鮮果茶",tea:"四季春青茶",flavor:"柚子・蜂蜜",topping:"柚肉",mood:"想來一點清爽和陽光的午後",description:"四季春的清新茶韻，接上柚子的明亮果香與淡淡蜂蜜甜感。口感輕盈，適合想換換心情的時候。",tags:["清爽","果肉","微酸"],x:"0%",y:"0%"},
  {id:2,name:"莓果優格",english:"BERRY YOGURT",category:"fruit",categoryName:"鮮果茶",tea:"茉莉綠茶",flavor:"草莓・優格",topping:"果粒",mood:"想要酸甜柔和的療癒感",description:"以莓果的酸甜香氣搭配柔和乳酸風味，入口輕柔、尾韻帶一點清爽茶感。像是午後甜點的輕盈版本。",tags:["酸甜","莓果","療癒"],x:"25%",y:"0%"},
  {id:3,name:"雲朵抹茶",english:"MATCHA CLOUD",category:"milk",categoryName:"奶香系",tea:"抹茶",flavor:"抹茶・奶香",topping:"綿密奶蓋",mood:"需要一口柔軟的專注時間",description:"抹茶微苦的草本香氣，和綿密奶蓋交疊成柔和層次。先喝到茶香，再慢慢感受奶香的圓潤。",tags:["奶蓋","茶香","濃郁"],x:"50%",y:"0%"},
  {id:4,name:"芒果椰椰",english:"MANGO COCONUT",category:"fruit",categoryName:"鮮果茶",tea:"椰奶基底",flavor:"芒果・椰香",topping:"芒果果肉",mood:"想把夏天留久一點",description:"熟成芒果的熱帶甜香，遇上溫潤椰香，口感飽滿又帶清新的果肉感。適合想念夏日的時候。",tags:["熱帶果香","果肉","甜香"],x:"75%",y:"0%"},
  {id:5,name:"黑糖珍珠拿鐵",english:"BROWN SUGAR LATTE",category:"milk",categoryName:"奶香系",tea:"紅茶・鮮奶",flavor:"黑糖・奶香",topping:"珍珠",mood:"今天想喝熟悉又安心的味道",description:"紅茶的醇厚茶韻與鮮奶柔順融合，黑糖香氣和Q彈珍珠帶來熟悉的經典口感。",tags:["珍珠","黑糖","經典"],x:"100%",y:"0%"},
  {id:6,name:"葡萄烏龍",english:"GRAPE OOLONG",category:"fruit",categoryName:"鮮果茶",tea:"烏龍茶",flavor:"葡萄・茶韻",topping:"葡萄果粒",mood:"想喝有層次的果香茶",description:"葡萄果香先輕輕綻開，接著是烏龍茶清晰而沉穩的回甘。果韻和茶香並行，甜感不會太厚重。",tags:["果香","茶韻","有層次"],x:"0%",y:"87%"},
  {id:7,name:"焙香奶茶",english:"ROASTED MILK TEA",category:"milk",categoryName:"奶香系",tea:"焙香烏龍",flavor:"焙茶・奶香",topping:"茶凍",mood:"適合收尾忙碌的一天",description:"焙火茶香帶出溫暖木質調，和牛奶交織出平衡的醇厚感。茶凍讓每一口多了柔軟咀嚼感。",tags:["焙茶","茶凍","溫潤"],x:"25%",y:"87%"},
  {id:8,name:"金桔檸檬",english:"KUMQUAT LEMON",category:"fruit",categoryName:"鮮果茶",tea:"青茶",flavor:"金桔・檸檬",topping:"檸檬片",mood:"想醒醒腦、轉換一下節奏",description:"金桔酸香和檸檬清新感相互提亮，搭配淡雅青茶底，酸甜俐落、入口清爽。",tags:["清爽","柑橘","微酸"],x:"50%",y:"87%"},
  {id:9,name:"紫芋鮮奶",english:"TARO MILK",category:"treat",categoryName:"療癒系",tea:"鮮奶基底",flavor:"芋頭・奶香",topping:"芋頭丁",mood:"想要一杯有飽足感的小確幸",description:"芋頭溫柔的穀物甜香和牛奶的滑順口感，揉合出綿密柔軟的風味。喝起來像一份紫色的小點心。",tags:["芋頭","奶香","綿密"],x:"75%",y:"87%"},
  {id:10,name:"翡翠冷萃",english:"JADE COLD BREW",category:"tea",categoryName:"純茶系",tea:"冷萃綠茶",flavor:"清新茶香",topping:"無配料",mood:"想要簡單喝茶、讓味蕾休息",description:"清亮茶湯帶著淡淡青草與花香，不加額外配料，留住純粹茶韻。適合在餐後或午後慢慢品飲。",tags:["純茶","無配料","清新"],x:"100%",y:"87%"}
];

const grid = document.querySelector("#drink-grid");
const queryInput = document.querySelector("#drink-search");
const resultCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const dialog = document.querySelector("#drink-dialog");
let activeFilter = "all";

function cardMarkup(drink) {
  return `<article class="drink-card" role="button" tabindex="0" data-id="${drink.id}" aria-label="查看${drink.name}風味詳情">
    <div class="drink-art" style="--x:${drink.x};--y:${drink.y}" role="img" aria-label="${drink.name}示意飲品圖片">
      <span class="drink-art-number">SIP / ${String(drink.id).padStart(2,"0")}</span><span class="drink-art-mark" aria-hidden="true">↗</span>
    </div>
    <div class="drink-card-copy"><h3 class="drink-name">${drink.name}</h3><span class="drink-type">${drink.categoryName}</span><p class="drink-eng">${drink.english}</p><p class="drink-one-line">${drink.tea} × ${drink.flavor}</p></div>
  </article>`;
}

function visibleDrinks() {
  const query = queryInput.value.trim().toLocaleLowerCase("zh-TW");
  return drinks.filter((drink) => {
    const categoryMatch = activeFilter === "all" || drink.category === activeFilter || (activeFilter === "milk" && drink.category === "treat");
    const searchable = [drink.name,drink.english,drink.categoryName,drink.tea,drink.flavor,drink.topping,drink.mood,...drink.tags].join(" ").toLocaleLowerCase("zh-TW");
    return categoryMatch && (!query || searchable.includes(query));
  });
}

function render() {
  const matches = visibleDrinks();
  grid.innerHTML = matches.map(cardMarkup).join("");
  resultCount.textContent = `找到 ${matches.length} 款風味`;
  noResults.hidden = matches.length > 0;
  grid.hidden = matches.length === 0;
}

function openDrink(id) {
  const drink = drinks.find((item) => item.id === Number(id));
  if (!drink) return;
  document.querySelector("#dialog-art").style.setProperty("--x", drink.x);
  document.querySelector("#dialog-art").style.setProperty("--y", drink.y);
  document.querySelector("#dialog-kicker").textContent = `風味提案 / ${String(drink.id).padStart(2,"0")}`;
  document.querySelector("#dialog-title").textContent = drink.name;
  document.querySelector("#dialog-description").textContent = drink.description;
  document.querySelector("#dialog-tags").innerHTML = drink.tags.map((tag) => `<span>${tag}</span>`).join("");
  document.querySelector("#dialog-mood").textContent = drink.mood;
  dialog.showModal();
}

filterButtons.forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const isActive = item === button;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
  render();
}));

queryInput.addEventListener("input", render);
grid.addEventListener("click", (event) => {
  const card = event.target.closest(".drink-card");
  if (card) openDrink(card.dataset.id);
});
grid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".drink-card")) {
    event.preventDefault();
    openDrink(event.target.dataset.id);
  }
});
document.querySelector("#reset-filters").addEventListener("click", () => {
  queryInput.value = "";
  activeFilter = "all";
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === "all";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  render();
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
render();
