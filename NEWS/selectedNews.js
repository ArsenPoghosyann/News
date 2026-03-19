const selectedNews = localStorage.getItem("selectedNews");
const title = document.getElementById("newsTitle");
title.innerText = selectedNews;

let news = JSON.parse(localStorage.getItem("APPLE_NEWS")).find(el => el.title === selectedNews);
if(!news) news = JSON.parse(localStorage.getItem("CRYPTO_NEWS")).find((el) => el.title === selectedNews);
const publishedAt = new Date(news.publishedAt).toLocaleString();
document.getElementById("date").innerText = "Published at: " + publishedAt;
document.getElementById("author").innerText = "Written by " + news.author + ".";
document.getElementById("image").setAttribute("src", news.urlToImage);
const link = document.getElementById("link");
link.innerText = news.description;
link.setAttribute("href", news.url);
console.log(localStorage.getItem("moneyCount"));