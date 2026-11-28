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
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        let oneStepper  = head;
        let twoStepper = head;

        while(twoStepper && twoStepper.next !== null) {
            oneStepper = oneStepper.next;
            twoStepper = twoStepper.next.next;

            if (oneStepper === twoStepper) {
                return true;
            }
        }

        return false;
    }
}
