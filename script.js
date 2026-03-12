fetch(urlEventos)
.then(res => res.json())
.then(data => {

let html="";

data.forEach(e=>{

html += `<p>${e.data} - ${e.evento}</p>`;

});

document.getElementById("https://script.google.com/macros/s/AKfycbykUwoZ6IIYRPQWor9AlvGHBzRKVckAspbcm4BSs8LJByHEwKYC9ZM_uo_p4k6JIZNG0g/exec").innerHTML = html;

});


fetch(urlAniversarios)
.then(res => res.json())
.then(data => {

let hoje = new Date();

let dia = hoje.getDate();
let mes = hoje.getMonth()+1;

let html="";

data.forEach(p=>{

if(p.dia == dia && p.mes == mes){

html += `<p>${p.nome}</p>`;

}

});

document.getElementById("https://script.google.com/macros/s/AKfycbwDfjz_1aC1BLXN3GIJsFbqUc63y-A-35qu5WDPTCDH2rqk9qWvCltHR0DHxGMHGIJHcw/exec").innerHTML = html;

});


fetch(urlFotos)
.then(res => res.json())
.then(data => {

let html="";

data.forEach(f=>{

html += `<img src="${f.link}">`;

});

document.getElementById("galeriaFotos").innerHTML = html;

});