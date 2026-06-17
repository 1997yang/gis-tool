export const dataUtil = {
    downloadFile: function () {
        let geo = app.data.results.map(m => {
            return Object.assign({ properties: { code: m.gbcode, name: m.name } }, { type: m.geojson.type }, { geometry: { coordinates: m.geojson.geometry.coordinates, type: "Point" } })
        });
        let geojson = {
            type: "FeatureCollection",
            features: geo
        }
        let sd = JSON.stringify(geojson)
        let blob = new Blob([sd], { type: 'application/json' })
        let url = URL.createObjectURL(blob)
        console.log(url);
        let a = document.createElement('a')
        a.href = url
        a.download = "文件.json"
        a.click()
        URL.revokeObjectURL(url)
    },
    /**
     * 二维数组
     * @param {*} columns 
     * @param {*} dataSource 
     * @returns 
     */
    reverseData: function (columns, dataSource) {
        let table = [];
        columns && columns.map((x, xIdx) => {
            table[xIdx] = [];
            table[xIdx][0] = x.title;
            if (x.children) {
                // console.log(table[xIdx]);
                table[xIdx][1] = reverseData(x.children, dataSource)
            } else {
                dataSource && dataSource.map((y, yIdx) => {
                    table[xIdx][yIdx + 1] = y[x.dataIndex];
                })
            }
        });
        return table;
    },
    districtTree: function (region, province, city, county) {
        let cityTree = [];
        let provinceTree = [];
        let regionTree = [];
        city.map(m => {
            let countys = county.filter(f => f.CityCode === m.Code);
            m.children = countys;
            cityTree.push(m);
        });
        province.map(m => {
            let citys = city.filter(f => f.ProvinceCode === m.Code);
            m.children = citys;
            provinceTree.push(m);
        });
        region.map(m => {
            let provinces = province.filter(f => f.RegionCode === m.Code);
            m.children = provinces;
            regionTree.push(m);
        });
        return regionTree;
    },
}