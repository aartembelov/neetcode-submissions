class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    divideArray(nums) {
        const pairs = new Set();

        for (let i = 0; i < nums.length; i++) {
            if (pairs.has(nums[i])) {
                pairs.delete(nums[i]);
            } else {
                pairs.add(nums[i]);
            }
        }

        return pairs.size === 0;
    }
}
