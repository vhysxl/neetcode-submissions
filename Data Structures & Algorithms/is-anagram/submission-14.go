func isAnagram(s string, t string) bool {
	letter := strings.Split(s, "")

	seen := make(map[string]int)

	for _, v := range letter {
		seen[v] += 1
	}

	for _, v := range t {
		seen[string(v)] -= 1
	}

	for _, v := range seen {
		if v != 0 {
			return false
		}
	}

	return true
}
