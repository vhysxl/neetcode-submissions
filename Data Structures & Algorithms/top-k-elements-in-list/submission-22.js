class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
    const freq = new Map()

    for (const num of nums) {
        freq.set(num, (freq.get(num) ?? 0) +1)
    }

    const list = [...freq.keys()]

    list.sort((a, b) => freq.get(b) - freq.get(a))

    return list.slice(0, k)
    }
}
