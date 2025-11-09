import Ebook from "./ebook.js";
const a = new Ebook("Преступление и наказание", 672, true, false);
const b = new Ebook("Мастер и Маргарита", 432, false, true);
a.show();
b.show();
const c = Ebook.clone(a);
console.log("a === c ?", a === c); 
a.delete();
a.show();

