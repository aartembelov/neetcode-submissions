class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let max = -1;

        let currentCounter = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 1) {
                currentCounter++;
            } else {
                max = Math.max(max, currentCounter);
                currentCounter = 0;
            }
        }

        return Math.max(max, currentCounter);
    }
}
