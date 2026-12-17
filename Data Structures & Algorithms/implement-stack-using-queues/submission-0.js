class MyStack {
    #main
    #helper

    constructor() {
        this.#main = [];
        this.#helper = [];
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.#helper.push(x);

        while(this.#main.length) {
            this.#helper.push(this.#main.shift());
        }

        [this.#main, this.#helper] = [this.#helper, this.#main];
    }

    /**
     * @return {number}
     */
    pop() {
        return this.#main.shift()
    }

    /**
     * @return {number}
     */
    top() {
        return this.#main[0];
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.#main.length === 0;
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
