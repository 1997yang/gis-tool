import * as turf from '@turf/turf';
import L from 'leaflet';
/**
 * 在Leaflet中，图层被绘制在不同的窗格（panes）上，例如markerPane、overlayPane、popupPane。Map panes 地图窗格是用于控制地图上图层顺序的DOM元素。 
 */
var myIcon = L.icon({
    iconUrl: 'my-icon.png',
    iconSize: [38, 95],
    iconAnchor: [22, 94],
    popupAnchor: [-3, -76],
    shadowUrl: 'my-icon-shadow.png',
    shadowSize: [68, 95],
    shadowAnchor: [22, 94]
});
const markerStyle = {
    icon:myIcon,
    title:"",
    opacity: 1,
};
const polyStyle = {
  color: "#333",
  fillColor: "transparent",
  weight: 2,
  fillOpacity: 1,
  offset: 10, // 设置标签偏移量
  pane: 'overlayPane' // 将polyline绘制在overlayPane上
};
const lineStyle = {
  color: "#333",
  fillColor: "transparent",
  dashArray: "5,10",
  weight: 2,
};

const cirStyle = {
  radius: 200,
  color: "#333",
  weight: 2,
};
const canvasStyle = {
  padding: 0.5,
  color: "#333",
  weight: 2,
};

export const geometryUtil = {
    point:function(latlng) {
        var point = L.point(latlng.x, latlng.y);
        return point;
    },
    marker:function(latlng) {
        let marker = L.marker(latlng,markerStyle);
        return marker;
    },
    polygon:function(latlngs) {
        let polygon = L.polygon(latlngs,polyStyle);
        return polygon;
    },
    rectangle:function(latlngs) {
        let rectangle = L.rectangle(latlngs,polyStyle);
        return rectangle;
    },
    polyline:function(latlngs) {
        let polyline = L.polyline(latlngs,lineStyle);
        return polyline;
    },
    circle:function(latlng) {
        let circle = L.circle(latlng,cirStyle);
        return circle;
    },
    canvas:function() {
        let renderer = L.canvas(canvasStyle);
        return renderer;
    },
    layerGroup:function() {
        let layerGroup = L.layerGroup();
        layerGroup.addLayer(polyline);
        return layerGroup;
    },
}