type Solution struct{}

func (s *Solution) Encode(strs []string) string {
	var result string

	for _, str := range strs {
		result = result + fmt.Sprint(len(str)) + "*" + str
	}

	return result
}

func (s *Solution) Decode(encoded string) []string {
	strLen := len(encoded)
	words := make([]string, 0)

	i := 0
	for i < strLen {
		j := i

		for encoded[j] != '*' {
			j++
		}

		wordLen := encoded[i:j]
		startWord := j + 1

		num, _ := strconv.Atoi(string(wordLen))

		endWord := num + startWord

		word := encoded[startWord:endWord]

		words = append(words, word)

		i = int(endWord)
	}

	return words
}
