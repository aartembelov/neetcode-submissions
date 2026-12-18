func climbStairs(n int) int {
	cache := make(map[int]int)
	
	return climbStairsWithCache(n, cache)
}

func climbStairsWithCache(n int, cache map[int]int) int {
	if v, ok := cache[n]; ok {
		return v
	}

	if n <= 1 {
		return 1
	}

	cache[n] = climbStairsWithCache(n-1, cache) + climbStairsWithCache(n-2, cache)

	return climbStairsWithCache(n-1, cache) + climbStairsWithCache(n-2, cache)
}
