class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    arrangeCoins(n: number): number {
		if (n === 1) {
			return 1;
		}

		let stairCount = 0;
		while (n > 0) {
			n = n - (stairCount + 1);
			if (n >= 0) {
				stairCount++;
			} else {
				break;
			}
		}

		return stairCount;
	}
}
