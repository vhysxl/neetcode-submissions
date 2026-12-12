class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
    if (s.length !== t.length) return false

    const count = new Map()

    for (const alphabet of s) {
        count.set(alphabet, (count.get(alphabet) ?? 0) + 1)
    }

    for (const alphabet of t) {
        count.set(alphabet, (count.get(alphabet) ?? 0) - 1)
    }

    for (const [_key, value] of count) {
        if (value != 0 || value !== 0) {
            return false
        }
    }

    return true
    }
}
