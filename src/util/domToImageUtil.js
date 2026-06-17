/**
 * dom元素转图片
 */
export const domToImageUtil = {
    divToImage: function (element) {
        return html2canvas(element).then(canvas => {
            // 创建图片对象
            const img = new Image();
            img.src = canvas.toDataURL();
        });
    },
    divToImageNative: function (element) {
        const canvas = document.createElement("canvas");
        canvas.width = element.clientWidth;
        canvas.height = element.clientHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(element, element.offsetLeft, element.offsetTop, element.offsetWidth, element.offsetHeight);

        const img = new Image();
        img.src = canvas.toDataURL("image/png");
        return img;
    },
    domToImage: function (element) {
        let svgTemplate = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
            <foreignObject width="100%" height="100%">
                <div xmlns="http://www.w3.org/1999/xhtml">
                ${element}
                </div>
            </foreignObject>
        </svg>`;
        const image = new Image();

        image.src = "data:image/svg+xml," + encodeURIComponent(svgTemplate);
        image.onload = function () {
            let canvas = document.createElement("canvas");
            canvas.width = image.width;
            canvas.height = image.height;
            let context = canvas.getContext("2d");
            context.drawImage(image, 0, 0, image.width, image.height);
            let url = canvas.toDataURL("image/jpg"); //得到图片的base64编码数据
            let a = document.createElement("a"); // 生成一个a元素
            let event = new MouseEvent("click"); // 创建一个单击事件
            a.download = '测试海报页面'; // 设置图片名称
            a.href = url; // 将生成的URL设置为a.href属性
            a.dispatchEvent(event); // 触发a的单击事件
        };
    }
}