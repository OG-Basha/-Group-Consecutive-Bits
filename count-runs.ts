
type stringToGroups = {
    bit: string,
    count: number
};
export function countRuns(bits: string): stringToGroups[] {
    if(bits === ""){
        return [];
    }

    const consecutiveG: stringToGroups[] = [];
    let currentBit = bits[0];
    let groupCount = 0;

    for(const ch of bits){
        if(ch === currentBit){
            groupCount++;
        }else{
            consecutiveG.push({bit : currentBit, count : groupCount});
            currentBit = ch;
            groupCount = 1;
        }
    }

    consecutiveG.push({bit : currentBit, count : groupCount});
    return consecutiveG;
}