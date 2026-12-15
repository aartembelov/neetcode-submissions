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
        const dummy = new ListNode(-1);
        let cur = dummy
        let remainder = 0;
        while (l1 !== null || l2 !== null) {
            const val1 = l1 ? l1.val : 0;
            const val2 = l2 ? l2.val : 0
            const sum = val1 + val2 + remainder; 

            remainder = Math.floor(sum / 10);
            const val = sum % 10;

            cur.next = new ListNode(val);

            l1 ? l1 = l1.next : null;
            l2 ? l2 = l2.next : null;
            cur = cur.next;
        }

        if (remainder) {
            cur.next = new ListNode(remainder);
        }

        return dummy.next;
    }
}
