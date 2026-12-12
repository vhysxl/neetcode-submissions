import "slices"

func groupAnagrams(strs []string) [][]string {
	result := make([][]string, 0)

	comb := make(map[string][]string)

	for _, str := range strs {
		b := []byte(str)
		slices.Sort(b)

		comb[string(b)] = append(comb[string(b)], str)
	}

	for _, group := range comb {
		result = append(result, group)
	}

	return result
}
