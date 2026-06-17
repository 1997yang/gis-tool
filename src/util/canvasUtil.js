
export const canvasUtil = {
    drawCircle: function (file) {
        // 获取 Canvas 元素
        var canvas = document.getElementById('myCanvas');
        // 获取 Canvas 上下文
        var ctx = canvas.getContext('2d');

        // 设置圆心坐标和半径
        var centerX = canvas.width / 2;
        var centerY = canvas.height / 2;
        var radius = 50;

        // 开始绘制路径
        ctx.beginPath();
        // 绘制圆形路径
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI, false);
        // 设置圆形填充颜色
        ctx.setLineDash([12, 12]); // 设置虚线间隔为5像素，间隔为5像素
        ctx.lineWidth = 2; // 设置线条宽度为2像素
        ctx.strokeStyle = 'red'; // 设置边框颜色为红色
        // 填充圆形
        ctx.stroke();
        // 结束路径绘制
        ctx.closePath();
    },
}