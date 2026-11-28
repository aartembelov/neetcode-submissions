// [5,1,5,6,7,1,10], l = 0, r = 1, p = 0
// l = 1, r = 2, p = 4
// l = 1, r = 3, p = 5
// l = 1, r = 4, p =  

class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let profit = 0;
        let left = 0;
        let right = 1;

        while(right < prices.length) {
            if (prices[left] >= prices[right]) {
                left = right;
                right += 1; 
            } else {
                const potentialProfit = prices[right] - prices[left];
                if (potentialProfit > profit) {
                    profit = potentialProfit;
                }
                right += 1;
            }
        }   

        return profit;
    }
}
