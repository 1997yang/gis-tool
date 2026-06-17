
export const stringUtil = {
    invertStr: function (str) {
        return str&&str.split("").reverse().join("");
    },
    titleCase: function (str) {
        return str&&str.replace(/\b\w/g, char => char.toUpperCase());
    },
    isTruthy: function (num) {
        return !!num;
    },
    truncateString: function (str, maxLength) {
        return (str.length > maxLength) ? `${str.slice(0, maxLength)}...` : str;
    },
}