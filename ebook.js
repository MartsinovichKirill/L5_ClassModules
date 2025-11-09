import Book from "./book.js";
export default class Ebook extends Book {
  constructor(title, pages, hard, digital = true) {
    super(title, pages, hard);
    this.digital = digital;
  }
  get getDigital() { return this.digital; }
  set setDigital(v) { this.digital = v; }
  show() {
    console.log("=== Ebook ===");
    super.show();
    console.log("digital:", this.digital);
  }
  delete() {
    this.digital = undefined;
    super.delete();
  }
  copy() {
    return this;
  }
  static clone(e) {
    return new Ebook(e.title, e.pages, e.hard, e.digital);
  }
}
