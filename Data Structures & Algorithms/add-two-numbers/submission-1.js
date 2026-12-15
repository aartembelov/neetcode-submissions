/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        const num1 = this.#getNumber(l1);
        const num2 = this.#getNumber(l2);
        const sum = num1 + num2;

        let prev = new ListNode();
        const dummy = new ListNode(-1, prev);
        for (const num of sum.toString().split("").reverse()) {
            prev.next = new ListNode(parseInt(num))
            prev = prev.next;
        }

        return dummy.next.next;
    }

    #getNumber(head) {
        let iterator = head;
        const num = [];
        while (iterator !== null) {
            num.unshift(iterator.val);
            iterator = iterator.next;
        }

        return BigInt(num.join(""));
    }
}
