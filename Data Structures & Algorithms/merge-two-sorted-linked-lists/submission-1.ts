/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// 2
// 1

class Solution {
    /**
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        let newList = new ListNode();
        const head = newList;

        while(list1 !== null && list2 !== null) {
            if(list1.val <= list2.val) {
                newList.next = list1
                list1 = list1.next;
            } else {
                newList.next = list2;
                list2 = list2.next;
            }
            newList = newList.next;
        }

        if (list1) {
            newList.next = list1;
        }

        if(list2) {
            newList.next = list2;
        }



        return head.next;
    }
}
