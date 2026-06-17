export const colorUtil = {
    rgbToHsv: function (r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, v = max;

        let d = max - min;
        s = max === 0 ? 0 : d / max;

        if (max === min) {
            h = 0; // achromatic
        } else {
            switch (max) {
                case r:
                    h = (g - b) / d + (g < b ? 6 : 0);
                    break;
                case g:
                    h = (b - r) / d + 2;
                    break;
                case b:
                    h = (r - g) / d + 4;
                    break;
            }
            h /= 6;
        }

        return [h * 360, s * 100, v * 100];
    },
    rgbTohex: function (r, g, b) {
        let hexc = r.toString(16);
        let hexg = g.toString(16);
        let hexb = b.toString(16);
        let rv = hexc.length == 1 ? "0" + hexc : hexc;
        let gv = hexg.length == 1 ? "0" + hexg : hexg;
        let bv = hexb.length == 1 ? "0" + hexb : hexb;
        return "#" + rv + gv + bv;
    },
    getRandomHex: function () {
        return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    }
}