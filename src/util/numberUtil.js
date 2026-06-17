
export const numberUtil = {
    /**
     * 整数相加
     * @param {*} number1 
     * @param {*} number2 
     */
    addInt: function (number1, number2) {
        number1 = number1.toString();
        number2 = number2.toString();
        let n1Len = number1.length;
        let n2Len = number2.length;
        let maxLen = n1Len > n2Len ? n1Len : n2Len;
        number1 = number1.padStart(maxLen,"0");
        number2 = number2.padStart(maxLen,"0");
        let sumNum = "";

        let wholeNumber = 0;
        for (let i = 0; i < maxLen; i++) {
            if (maxLen - i > 0) {
                let n1 = number1.substr(maxLen - (i+1), 1);
                let n2 = number2.substr(maxLen - (i+1), 1);
                let remainder = (Number(n1) + Number(n2)) % 10;
                if(wholeNumber){
                    remainder += wholeNumber;
                    wholeNumber = 0;
                }
                wholeNumber = parseInt((Number(n1) + Number(n2)) / 10);
                sumNum = remainder.toString().concat(sumNum);
            }
        }
        return sumNum;
    },
}