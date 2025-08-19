class DataStore<T> {
  private data: T[] = [];

  add(item: T): void {
    this.data.push(item);
  }

  getAll(): T[] {
    return this.data;
  }

  remove(index: number): void {
    this.data.splice(index, 1);
  }
}

const numberStore = new DataStore<number>();
numberStore.add(1);
numberStore.add(2);
console.log(numberStore.getAll()); 
numberStore.remove(0);
console.log(numberStore.getAll()); 
const stringStore = new DataStore<string>();
stringStore.add("hello");
console.log(stringStore.getAll()); 
