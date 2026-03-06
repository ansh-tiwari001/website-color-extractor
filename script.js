const input = document.getElementById("imageInput");
const uploadArea = document.getElementById("uploadArea");
const preview = document.getElementById("preview");
const palette = document.getElementById("palette");

uploadArea.addEventListener("click", () => input.click());

input.addEventListener("change", handleImage);

uploadArea.addEventListener("dragover", e=>{
e.preventDefault();
});

uploadArea.addEventListener("drop", e=>{
e.preventDefault();
const file = e.dataTransfer.files[0];
processFile(file);
});

function handleImage(){
const file = input.files[0];
processFile(file);
}

function processFile(file){

const reader = new FileReader();

reader.onload = function(e){

preview.src = e.target.result;
preview.style.display="block";

extractColors(e.target.result);

}

reader.readAsDataURL(file);

}

function rgbToHex(r,g,b){
return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}

function extractColors(src){

palette.innerHTML="";

const img = new Image();
img.src = src;

img.onload = function(){

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.width = img.width;
canvas.height = img.height;

ctx.drawImage(img,0,0);

const data = ctx.getImageData(0,0,canvas.width,canvas.height).data;

let colors = {};

for(let i=0;i<data.length;i+=40){

let r=data[i];
let g=data[i+1];
let b=data[i+2];

let hex = rgbToHex(r,g,b);

colors[hex]=(colors[hex]||0)+1;

}

let sorted = Object.entries(colors)
.sort((a,b)=>b[1]-a[1])
.slice(0,8);

sorted.forEach(c=>{

const box = document.createElement("div");
box.className="color-box";

box.style.background=c[0];
box.innerText=c[0];

box.onclick=()=>{
navigator.clipboard.writeText(c[0]);
box.innerText="Copied!";
setTimeout(()=>box.innerText=c[0],1000);
}

palette.appendChild(box);

});

}

}