class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
    const group = new Map();

    for (const word of strs) {
        const key = word.split("").sort().join("")


        group.set(key, [...(group.get(key) ?? []), word])
    }

    const result = []

    for (const [_i, v] of group) {
        result.push(v)
    }

    return result

    }
}
