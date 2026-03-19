let date = new Date();
let nextDayLeftTime = {
  seconds: 60 - date.getSeconds(),
};
nextDayLeftTime.minutes = nextDayLeftTime.seconds
  ? 59 - date.getMinutes()
  : 60 - date.getMinutes();
nextDayLeftTime.hours = nextDayLeftTime.minutes
  ? 23 - date.getHours()
  : 24 - date.getHours();

let nextDay =
  3600000 * nextDayLeftTime.hours +
  60000 * nextDayLeftTime.minutes +
  1000 * nextDayLeftTime.seconds;

setTimeout(() => {
  cryptoPriceFetch();
  newsFetch("CRYPTO_NEWS_API");
  newsFetch("APPLE_NEWS_API");
  location.reload();
  setInterval(() => {
    cryptoPriceFetch();
    newsFetch("CRYPTO_NEWS_API");
    newsFetch("APPLE_NEWS_API");
    location.reload();
  }, 3600000 * 24);
}, nextDay);

localStorage.setItem("NEWS_KEY", "608c13e007c0470e8f109e7622e95a23");
localStorage.setItem(
  "CRYPTO_PRICE_API",
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd",
);
localStorage.setItem(
  "CRYPTO_NEWS_API",
  "https://newsapi.org/v2/everything?q=crypto&apiKey=",
);
localStorage.setItem(
  "APPLE_NEWS_API",
  "https://newsapi.org/v2/everything?q=apple&apiKey=",
);

localStorage.setItem("moneyCount", 0);

(() => {
  cryptoPriceFetch();
  newsFetch("CRYPTO_NEWS_API");
  newsFetch("APPLE_NEWS_API");
})();

async function cryptoPriceFetch() {
  await fetch(localStorage.getItem("CRYPTO_PRICE_API"))
    .then((res) => res.json())
    .then((data) => {
      localStorage.setItem("bitcoinPrice", data.bitcoin.usd);
      localStorage.setItem("ethereumPrice", data.ethereum.usd);
    });
}

async function newsFetch(newsName) {
  await fetch(localStorage.getItem(newsName) + localStorage.getItem("NEWS_KEY"))
    .then((res) => res.json())
    .then((data) => {
      const res = data.articles.filter((_, index) => 20 > index);
      localStorage.setItem(newsName.substring(0, newsName.length - 4), JSON.stringify(res));
    });
}

function cryptoPriceDraw() {
  document.getElementById("prices").innerHTML =
    `Bitcoin: $${localStorage.getItem("bitcoinPrice")}<br>Ethereum: $${localStorage.getItem("ethereumPrice")}`;
}
cryptoPriceDraw();

function newsDraw(newsName) {
  let html = "";
  JSON.parse(localStorage.getItem(newsName)).forEach((a) => {
    html += `<div class="card"><a class="link" href="./page.html" target="_blank">${a.title}</a></div>`;
  });
  document.getElementById(newsName).innerHTML = html;
  cardNodeFunc();
}

newsDraw("CRYPTO_NEWS");
newsDraw("APPLE_NEWS");

function cardNodeFunc() {
  let linkNode = document.querySelectorAll(".link");
  linkNode.forEach((el) => {
    el.addEventListener("click", function (e) {
      e.stopImmediatePropagation();
      const moneyCount = +localStorage.getItem("moneyCount") + 0.5;
      localStorage.setItem("moneyCount", moneyCount);
      localStorage.setItem("selectedNews", el.innerText);
    });
  });
}
