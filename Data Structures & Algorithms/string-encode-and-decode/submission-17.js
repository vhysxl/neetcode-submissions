class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
            let result = ""
    for (const str of strs) {
        result = result + str.length + "*" + str
    }

    return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
            const sentenceLength = str.length;
    const wordArr = []

    for (let i = 0; i < sentenceLength;) {
        let j = i;
        
        while(str[j] != '*') {
            j++;
        }

        const wordLen = Number(str.slice(i, j))
        const wordStart = j + 1
        const wordEnd = wordStart + wordLen
        const word = str.slice(wordStart, wordEnd)

        wordArr.push(word)

        i = wordEnd
    }

    return wordArr
    }
}
