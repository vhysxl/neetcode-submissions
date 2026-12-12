class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
            const seen = new Map()

    for (const [i, v] of nums.entries()) {
        const comp = target - v;

        if (seen.has(comp)) {
            return [seen.get(comp), i]
        }

        seen.set(v, i)
    }

    return []
    }
}
