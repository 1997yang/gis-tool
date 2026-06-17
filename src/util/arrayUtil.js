
export const arrayUtil = {
    uniqueArray: function (arr) {
        return [...new Set(arr)];
    },
    isTruthy: function (num) {
        return !!num;
    },
}