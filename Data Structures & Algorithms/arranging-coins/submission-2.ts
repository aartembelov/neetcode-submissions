class Solution {
	/**
	 * @param {number} n
	 * @return {number}
	 */
	arrangeCoins(n: number): number {
		let left = 0;
		let right = n;

		let result = 0
		while (left <= right) {
			const mid = Math.floor((left + right) / 2);
			const coinsNeeded = (mid / 2) * (mid + 1)

			if (coinsNeeded > n) {
				right = mid - 1;
			} else {
				result = Math.max(mid, result);
				left = mid + 1;
			}
		}

		return result;
	}
}
