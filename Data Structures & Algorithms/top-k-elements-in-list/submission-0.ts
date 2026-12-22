class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequentBruteForce(nums: number[], k: number): number[] {
        const frequencies = new Map<number, number>();

        for (const n of nums) {
            const frequency = frequencies.get(n);

            if (frequency !== undefined) frequencies.set(n, frequency + 1);
            else frequencies.set(n, 1);
        }

        return [...frequencies]
            .sort((a,b) => b[1] - a[1])
            .slice(0, k)
            .map(([num]) => num);
    }

      /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const frequencies = new Map<number, number>();

        for (const n of nums) {
            const frequency = frequencies.set(n, (frequencies.get(n) ?? 0) + 1);
        }


        let buckets: number[][] =  Array.from({ length: nums.length +1 }, () => []);
        for (const [num, count] of frequencies) {
            buckets[count].push(num);
        }

        const result: number[] = [];
        for (let count = nums.length; count > 0 && result.length < k; count--) {
            result.push(...buckets[count]);
        }
        return result;
    }
}
