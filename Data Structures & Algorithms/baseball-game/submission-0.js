class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const stack = []

        for (let i = 0; i < operations.length; i++) {
            switch (operations[i]) {
                case '+': {
                    const first = stack.pop();
                    const second = stack.pop();
                    stack.push(second, first, first+second);
                    break;
                }   
                case 'D': {
                    const first = stack.pop();
                    stack.push(first, first * 2);
                    break;
                }
                case 'C':
                    stack.pop();
                    break;
                default:
                    stack.push(Number(operations[i]));
            }
        }

        
        return stack.reduce((acc, cur) => acc + cur, 0);
    }
}
