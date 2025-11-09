export default class Book {
  #secret = false;
  constructor(title = "", pages = 0, hard = false) {
    this.title = title;
    this.pages = pages;
    this.hard = hard;
  }
  get getTitle() { return this.title; }
  set setTitle(v) { this.title = v; }
  get getPages() { return this.pages; }
  set setPages(v) { this.pages = v; }
  get getHard() { return this.hard; }
  set setHard(v) { this.hard = v; }
  show() {
    console.log("=== Book ===");
    console.log("title:", this.title);
    console.log("pages:", this.pages);
    console.log("hard:", this.hard);
    console.log("secret (private):", this.#secret);
  }
  delete() {
    this.title = undefined;
    this.pages = undefined;
    this.hard = undefined;
  }
  copy() {
    return this;
  }
  #makeSecret() {
    this.#secret = true;
  }
  makeBookSecret() {
    this.#makeSecret();
  }
  static clone(b) {
    return new Book(b.title, b.pages, b.hard);
  }
}
