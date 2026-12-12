func topKFrequent(nums []int, k int) []int {
	freq := make(map[int]int)

	for _, num := range nums {
		freq[num] += 1
	}

	arr := make([]int, 0, len(freq))

	for i := range freq {
		arr = append(arr, i)
	}

	sort.Slice(arr, func(i, j int) bool {
		return freq[arr[i]] > freq[arr[j]]
	})

	return arr[:k]
}
