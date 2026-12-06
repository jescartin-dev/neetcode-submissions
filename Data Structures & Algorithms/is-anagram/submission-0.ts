class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    // isAnagram(s: string, t: string): boolean {
    //     if (s.length !== t.length) return false;
        
    //     const length = s.length;
    //     for (let i = 0; i < length; i++) {
    //         const c = s[i];
    //         let countS = 0;
    //         let countT = 0;

    //         for (let j = 0; j < length; j++) {
    //             if(s[j] === c) countS++;
    //             if(t[j] === c) countT++;
    //         }

    //         if (countS !== countT) return false;
    //     }
    //     return true;
    // }
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        
        const count = new Map<string, number>();

        for (const cs of s) {
            count.set(cs, (count.get(cs) ?? 0) + 1)
        }

        for (const ct of t) {
            if (!count.get(ct)) return false;
            count.set(ct, count.get(ct) - 1);
        }

        return true;
    }
}