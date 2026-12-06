class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
    const numbers = new Set();

    for (const v of nums) {
      if (numbers.has(v)) {
        return true
      }

      numbers.add(v)
    }

    return false;
    }
}
