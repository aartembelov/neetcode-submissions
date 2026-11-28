class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let maxLen = 0;
        let set = new Set();

        let l = 0;
        let r = 0;

        while(r < s.length) {
            if(set.has(s[r])) {
               set.delete(s[l]);

               l += 1;     

            } else {
                set.add(s[r]);

                maxLen = Math.max(maxLen, set.size);

                r++;
            }
        }

        return maxLen;
    }
}
