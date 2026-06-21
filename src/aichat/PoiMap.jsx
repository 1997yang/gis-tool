import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// 修复 Leaflet 默认图标在 React 中的丢失问题
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// 视图重置组件：当地图中心点变化时，自动平移视角
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 14); // 设置中心点和缩放级别
    }
  }, [center, map]);
  return null;
}

export default function PoiMap({ pois, center }) {
  // center 格式为 [纬度, 经度]
  return (
    <MapContainer 
      center={center} 
      zoom={14} 
      style={{ height: '500px', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <ChangeView center={center} />

      {/* 搜索中心点标记 */}
      <Marker position={center}>
        <Popup><b>您的查询中心位置</b></Popup>
      </Marker>

      {/* 设施点循环渲染 */}
      {pois && pois.map((poi) => (
        <Marker 
          key={poi.id} 
          position={[poi.latitude, poi.longitude]}
        >
          <Popup>
            <div>
              <b>{poi.name}</b>
              <p>分类：{poi.category}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}