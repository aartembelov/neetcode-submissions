class ListNode {
    val;
    prev;
    next;
    constructor(val = null, prev = null, next = null) {
        this.val = val;
        this.prev = prev;
        this.next = next;
    }
}

class MyLinkedList {
    #head
    #tail

    constructor() { }

    /**
     * @param {number} index
     * @return {ListNode}
     */
    getPrev(index) {
        const iterator = this.#iterate(index);
        return iterator;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        const nodeAtIndex = this.#iterate(index);

        return nodeAtIndex ? nodeAtIndex.val : -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtHead(val) {
        if (!this.#head) {
            this.#head = new ListNode(val)
            this.#tail = this.#head;
            return;
        }

        const newHead = new ListNode(val, null, this.#head);
        this.#head.prev = newHead;
        this.#head = newHead;

        let iterator = this.#head;
        while (iterator.next !== null) {
            iterator = iterator.next;
        }



        this.#tail = iterator;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtTail(val) {
        const newTail = new ListNode(val, this.#tail);
        this.#tail.next = newTail;
        this.#tail = newTail;
    }

    /**
     * @param {number} index
     * @param {number} val
     * @return {void}
     */
    addAtIndex(index, val) {
        if (index === 0) return this.addAtHead(val);

        const prev = this.#iterate(index - 1);
        if (!prev) return;
        if (prev === this.#tail) return this.addAtTail(val);

        const node = new ListNode(val, prev, prev.next);
        prev.next.prev = node;
        prev.next = node;
    }

    /**
     * @param {number} index
     * @return {void}
     */
    deleteAtIndex(index) {
        const nodeAtIndex = this.#iterate(index);
        if (!nodeAtIndex) return;

        const prev = nodeAtIndex.prev;
        const next = nodeAtIndex.next;

        if (prev) prev.next = next;
        else this.#head = next;

        if (next) next.prev = prev;
        else this.#tail = prev;
    }

    #iterate(index) {
        let iterator = this.#head;
        for (let i = 0; i < index; i++) {
            if (!iterator) {
                return;
            }

            iterator = iterator.next;
        }
        return iterator;
    }
}
