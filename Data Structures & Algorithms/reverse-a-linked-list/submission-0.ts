/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

//   0 -> 1 -> 2 -> 3
// p h    n
//   0    1 -> 2 -> 3
//   p    h    n
//   0 <- 1 -> 2 -> 3
//        p    h    n
//   0 <- 1 <- 2 -> 3
//        p    h    n


class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        let prev = null
        while(head !== null) {
            const next = head.next;
            
            head.next = prev;
            prev = head;

            head = next;
        }
        return prev;
    }
}
