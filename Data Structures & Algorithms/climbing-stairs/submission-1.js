class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n, hashmap = {}) {
        if (hashmap[n]) {
            return hashmap[n];
        }

        if (n <= 1) {
            hashmap[n] = 1
            return 1;
        }

        hashmap[n] = this.climbStairs(n-1, hashmap) + this.climbStairs(n-2, hashmap)

        return this.climbStairs(n-1, hashmap) + this.climbStairs(n-2, hashmap);
    }
}
