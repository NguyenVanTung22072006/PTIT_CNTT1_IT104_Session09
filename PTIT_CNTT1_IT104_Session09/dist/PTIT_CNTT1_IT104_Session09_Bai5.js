"use strict";
class DataStore {
    constructor() {
        this.data = [];
    }
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    remove(index) {
        this.data.splice(index, 1);
    }
}
const numberStore = new DataStore();
numberStore.add(1);
numberStore.add(2);
console.log(numberStore.getAll());
numberStore.remove(0);
console.log(numberStore.getAll());
const stringStore = new DataStore();
stringStore.add("hello");
console.log(stringStore.getAll());
