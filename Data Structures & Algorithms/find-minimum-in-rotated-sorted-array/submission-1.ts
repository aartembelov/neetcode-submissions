// [5,1,2,3,4]
// l = 0, r = 4, mid = 2, min = 2
// l = 1, r = 4, mid = 2, min = 2
// l = 1, r = 2, mid = 1, min = 1
// 

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let left = 0;
        let right = nums.length - 1;

        let min = Infinity;
        while (left <= right) {
            const mid = Math.floor((right + left) / 2);
            if (min > nums[mid]) {
                min = nums[mid];
            }

            if (nums[left] > nums[right]) {
                left += 1;
                continue;
            }

            if (nums[mid] >= min) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return min;
    }
}
