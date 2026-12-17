// students = [1,1,0,0], sandwiches = [0,1,0,1], moved = []
// students = [1,0,0], sandwiches = [0,1,0,1], moved = [1]
// students = [0,0], sandwiches = [0,1,0,1], moved = [1,1]
// students = [0], sandwiches = [1,0,1], moved = [1,1]
// students = [], sandwiches = [1,0,1], moved = [1,1,0]


class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students, sandwiches) {
        
        let result = students.length;
        const studentPreferences = students.reduce((hashmap, preference) => {
            hashmap[preference] = 1 + (hashmap[preference] ?? 0);
            return hashmap;
        }, {});

        
        for (let i = 0; i < sandwiches.length; i++) {
            if (studentPreferences[sandwiches[i]] > 0) {
                studentPreferences[sandwiches[i]]--;
                result--;
            } else {
                return result;
            }
        }


        return result;
    }
}
