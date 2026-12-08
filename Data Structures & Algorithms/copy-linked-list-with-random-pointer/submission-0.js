// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {

        const visited = new Map();
        visited.set(null, null);
        
        let cur = head;
        while (cur !== null) {
            const copy = new Node(cur.val);
            visited.set(cur, copy);
            cur = cur.next;
        }

        cur = head;
        while (cur !== null) {
            const copy = visited.get(cur);
            copy.next = visited.get(cur.next);
            copy.random = visited.get(cur.random);
            cur = cur.next;
        }

        return visited.get(head);
    }
}
