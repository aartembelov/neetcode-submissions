// [1, 2, 3, 4], h = 9
// 

class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        const max = Math.max(...piles)
        let k = max
 

        let left = 1;
        let right = max;
        while(left <= right) {
            const prev = k;
            k = Math.floor((right + left) / 2);

            let counter = 0;
            for (let i = 0; i < piles.length; i++) {
                counter += Math.ceil(piles[i] / k);
                if (counter > h) {
                    break;
                } 
            }

            console.log(counter, k, "|", left, right)

            if(counter > h) {
                left = k + 1;
                k = prev;
            } else {
                right = k - 1;
            }
        }



        return k;
    }
}
