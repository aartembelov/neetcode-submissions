class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) {
            return false;
        }

        const need = this.buildHash(s1);

        for (let r = 0; r < s2.length - s1.length + 1; r++) {
            const have = this.buildHash(s2.slice(r,r + s1.length));
            if (this.compareHashes(need, have)) {
                return true;
            }
        }

       

        return false;
    }

    private buildHash(str: string): Record<string, number> {
        const hash = {}
        for (let i = 0; i < str.length; i++) {
            hash[str[i]] = 1 + (hash[str[i]] ?? 0);
        }
        return hash;
    }

    private compareHashes(hash1, hash2): boolean {
        for (let key of Object.keys(hash1)) {
            if (hash1[key] !== hash2[key]) {
                return false;
            }
        }
        return true;
    }
}
