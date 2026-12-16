class BrowserHistory {
    #stack;
    #top;

    /**
     * @constructor
     * @param {string} homepage
     */
    constructor(homepage) {
        this.#stack = [homepage];
        this.#top = 0;
    }

    /**
     * @param {string} url
     * @return {void}
     */
    visit(url) {
        this.#stack = this.#stack.slice(0, this.#top + 1);
        this.#stack.push(url);
        this.#top += 1;
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    back(steps) {
        this.#top = steps > this.#top ? 0 : this.#top - steps;

        return this.#stack[this.#top];
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    forward(steps) {
        this.#top = steps + this.#top > this.#stack.length - 1 
            ? this.#stack.length - 1
            : steps + this.#top;

        return this.#stack[this.#top];
    }
}

/**
 * Your BrowserHistory object will be instantiated and called as such:
 * var obj = new BrowserHistory(homepage)
 * obj.visit(url)
 * var param_2 = obj.back(steps)
 * var param_3 = obj.forward(steps)
 */
