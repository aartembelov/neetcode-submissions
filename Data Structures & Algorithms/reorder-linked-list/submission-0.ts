/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// 0, 1, 2, 3, 4, 5, 6
// s                 f

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        if (!head) {
            return;
        }

        let slow = head;
        let fast = head;
        
        while (slow && slow.next !== null) {
            let prev = fast;
            while (fast && fast.next !== null) {
                prev = fast;
                fast = fast.next;
            }

            prev.next = null;
            const next = slow.next;
            slow.next = fast;
            fast.next = next;

            slow = next;
            fast = next;
        }
    }
}
