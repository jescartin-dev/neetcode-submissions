class SolutionBruteForce {
    isAnagram(a: string, b: string): boolean {
        if (a.length !== b.length) return false

        const sortChars = (c: string) => c.split("").sort().join("");
        return sortChars(a) === sortChars(b);
    }

    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result: string[][] = [];
        const used = new Array<boolean>(strs.length).fill(false);

        for(let i = 0; i < strs.length; i++) {
            if (used[i]) continue;

            const group = [strs[i]];
            for(let j = i + 1; j < strs.length; j++) {
                if (!used[j] && this.isAnagram(strs[i], strs[j])) {
                    group.push(strs[j]);
                    used[j] = true;
                }
            }

            result.push(group);
        }
        return result;
    }
}

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>();

        for (const s of strs) {
            const key = s.split("").sort().join("");
            const group = groups.get(key);

            if (group) group.push(s);
            else groups.set(key, [s]);
        }


        return [...groups.values()]  
    }
}
