/**
 * dom元素工具
 */
export const domToImageUtil = {
    
    domListen: function (element) {
        var observer = new MutationObserver(function (mutations, observer) {
            mutations.forEach(function (mutation) {
                console.log(mutation);
            });
        });
        var config = {
            attributes: true,
            attributeOldValue: true,
            attributeFilter: ['style']
        };
        var el = document.getElementById('demo');
        observer.observe(el, config);
    },
    openElement:function(element){
        let divContents = element.innerHTML;
        var printWindow = window.open('', '', 'height=1200,width=1600');
        // 将div的内容写入新窗口的文档
        printWindow.document.write('<html><head><title>open element</title>');
        printWindow.document.write('<style>body{font-family: Arial, sans-serif; padding: 20px;}</style>'); // 添加样式
        printWindow.document.write(`</head><body>${divContents}</body></html>`);
        // printWindow.document.close();
        // printWindow.print();
    }
}