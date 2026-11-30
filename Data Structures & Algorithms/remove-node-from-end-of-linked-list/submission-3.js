/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// 1 -> 2 -> 3 -> 4    n = 2
// f         f
// s    s

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        
        const listLen = this.#getListLength(head);

        const itemPosition = listLen - n;

        console.log(listLen, itemPosition);
        
        let isLast = false;
        let prev = head;
        let pointer = head;
        for (let i = 0; i < itemPosition; i++){
            isLast = pointer.next === null;
            prev = pointer;
            pointer = pointer.next
        }

        console.log(pointer);

        if (pointer === head) {
            head = head.next;
        } 
        else if (isLast) {
            prev.next = null;
        } else {
            prev.next = pointer.next;
        }


        return head;
    }

    #getListLength(head) {
        let len = 0
        let pointer = head
        while(pointer) {
            len++;    
            pointer = pointer.next;
        }
        return len;
    }
}
