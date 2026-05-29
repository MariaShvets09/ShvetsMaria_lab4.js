class BiDirectionalPriorityQueue {
    constructor() {
        this.items = [];
    }

    enqueue(item, priority) {
        this.items.push({ item, priority });
    }

    dequeue(type) {
        if (this.items.length === 0) {
            return "Queue is empty";
        }

        switch (type) {
            case "highest":
                let maxIndex = this.items.findIndex(
                    x => x.priority === Math.max(...this.items.map(i => i.priority))
                );
                return this.items.splice(maxIndex, 1)[0];

            case "lowest":
                let minIndex = this.items.findIndex(
                    x => x.priority === Math.min(...this.items.map(i => i.priority))
                );
                return this.items.splice(minIndex, 1)[0];

            case "oldest":
                return this.items.shift();

            case "newest":
                return this.items.pop();

            default:
                return "Invalid operation";
        }
    }

    peek(type) {
        if (this.items.length === 0) {
            return "Queue is empty";
        }

        switch (type) {
            case "highest":
                return this.items.reduce((a, b) =>
                    a.priority > b.priority ? a : b
                );

            case "lowest":
                return this.items.reduce((a, b) =>
                    a.priority < b.priority ? a : b
                );

            case "oldest":
                return this.items[0];

            case "newest":
                return this.items[this.items.length - 1];

            default:
                return "Invalid operation";
        }
    }
}

// Testing
const queue = new BiDirectionalPriorityQueue();

queue.enqueue("Task A", 3);
queue.enqueue("Task B", 1);
queue.enqueue("Task C", 5);
queue.enqueue("Task D", 2);

console.log("Highest:", queue.peek("highest"));
console.log("Lowest:", queue.peek("lowest"));
console.log("Oldest:", queue.peek("oldest"));
console.log("Newest:", queue.peek("newest"));

console.log("Remove highest:", queue.dequeue("highest"));
console.log("Remove lowest:", queue.dequeue("lowest"));
console.log("Remove oldest:", queue.dequeue("oldest"));
console.log("Remove newest:", queue.dequeue("newest"));