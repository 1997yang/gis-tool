
export const dateUtil = {
    isLeapYear: function (arr) {
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    },
    currentTime : function (num) {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    },
    compareDates:function(d1,d2){
        var date1 = new Date(d1);
        var date2 = new Date(d2);
        var result = Date.parse(date1) > Date.parse(date2);
        return result;
    },
    getLastMonth:function() {
        var date = new Date();
        var year = date.getFullYear();   //当前年：四位数字
        var month = date.getMonth();     //当前月：0-11
        if (month == 0) {   //如果是0，则说明是1月份，上一个月就是去年的12月
            year -= 1;
            month = 12;
        }
        month = month < 10 ? ('0' + month) : month;   //月份格式化：月份小于10则追加个0
        let lastYearMonth = year + '-' + month;
        return lastYearMonth;
    },
    getYearMonth:function(dateStr,symbol){
        let formattedDate = moment(dateStr.substring(0, 4) + "-" + dateStr.substring(4), "YYYY-MM").format("YY" + symbol + "MM");
        return formattedDate;
    },
    getFullYearMonth:function(dateStr){
        let formattedDate = moment(dateStr.substring(0, 4) + "-" + dateStr.substring(4), "YYYY-MM").format("YYYY-MM");
        return formattedDate;
    },
}