import React, { useState } from 'react';
import { Input, Button, Card, Table, Row, Col, Space, Layout, message } from 'antd';
import PoiMap from './PoiMap';
import { apiService } from '../service/apiService';
const { Sider, Content } = Layout;

export default function ChatAgent() {
    const [loading, setLoading] = useState(false);
    const [chatMessages, setChatMessages] = useState([]);
    const [inputText, setInputText] = useState('');

    // 模拟从后端接口解析出来的 POI 列表和中心点
    const [center, setCenter] = useState([39.90421, 116.407395]); // 默认天安门 [lat, lng]
    const [pois, setPois] = useState([]);

    const handleSend = async () => {
        // 1. 在此处调用你自己的后端接口 /api/agent/chat
        // 2. 拿到响应后，如果包含设施数据，可以通过正则或提取 JSON 更新 center 和 pois 状态
        if (!inputText.trim()) return;
        const newMessages = [...chatMessages, { sender: 'user', content: inputText }];
        setChatMessages(newMessages);
        setInputText('');
        try {
            setLoading(true);
            // 直接调用封装好的方法，自动带 token、自动处理异常提示
            //我在经度 116.3979、纬度 39.9087，帮我看看附近 10000 米有什么设施？
            const res = await apiService.chatAgent({
                conversationId: "session_008",
                userId: "user_123",
                message: inputText
            });
            if(!res.success) return;
            console.log(res);
            const replyContent = res.message || res.content || '';
            // TODO: 在这里处理大模型返回的 POI 列表更新地图状态
            setChatMessages(prev => [...prev, { sender: 'assistant', content: replyContent }]);
            // if (res.data && res.data.pois) {
            //     setPois(res.data.pois);
            //     if (res.data.pois.length > 0) {
            //         setCenter([res.data.pois[0].latitude, res.data.pois[0].longitude]);
            //     }
            // } else {
            //     // 兜底策略：尝试从大模型回复文本的文字中通过正则提取坐标
            //     // 实际开发中，建议后端直接将解析后的 POI 数组与消息体分离返回，前端更好处理。
            //     const match = replyContent.match(/经度\s*([0-9.]+).+纬度\s*([0-9.]+)/);
            //     if (match) {
            //         const lng = parseFloat(match[1]);
            //         const lat = parseFloat(match[2]);
            //         setCenter([lat, lng]);
            //         // 假设查到了数据，更新点位（演示用）
            //         setPois([
            //             { id: 99, name: '查询中心点设施', category: '兴趣点', latitude: lat, longitude: lng }
            //         ]);
            //     }
            // }
        } catch (error) {
            console.error('接口调用失败：', error);
            message.error('后端服务请求异常，请稍后再试');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { title: '名称', dataIndex: 'name', key: 'name' },
        { title: '类别', dataIndex: 'category', key: 'category' }
    ];

    return (
        <Layout style={{ height: '100vh', padding: '24px', background: '#f0f2f5' }}>
            {/* 左侧对话与列表区域 */}
            <Sider width={450} style={{ background: '#fff', padding: '16px', marginRight: '16px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px', border: '1px solid #e8e8e8', padding: '12px', borderRadius: '4px' }}>
                        {/* 简易聊天气泡展示区，可渲染 messages */}
                        {chatMessages.map((msg, i) => (
                            <div
                                key={i}
                                style={{
                                    textAlign: msg.sender === 'user' ? 'right' : 'left',
                                    marginBottom: '10px',
                                    color: msg.sender === 'user' ? '#1890ff' : 'rgba(0, 0, 0, 0.85)'
                                }}
                            >
                                <b>{msg.sender === 'user' ? '我：' : 'AI助手：'}</b>
                                <div>{msg.content}</div>
                            </div>
                        ))}
                    </div>
                    <Space.Compact style={{ width: '100%' }}>
                        <Input
                            value={inputText}
                            disabled={loading}
                            onChange={e => setInputText(e.target.value)}
                            placeholder="输入你的地理查询需求..."
                            onPressEnter={handleSend}
                        />
                        <Button type="primary" loading={loading} onClick={handleSend}>发送</Button>
                    </Space.Compact>
                </div>
            </Sider>

            {/* 右侧地图与表格展示区 */}
            <Content style={{ background: '#fff', padding: '16px', borderRadius: '8px' }}>
                <Row gutter={[16, 16]} style={{ height: '100%' }}>
                    <Col span={16} style={{ height: '100%' }}>
                        {/* 动态传入中心点和点位数据 */}
                        <PoiMap pois={pois} center={center} />
                    </Col>
                    <Col span={8} style={{ height: '100%', overflowY: 'auto' }}>
                        <Card title="周边设施列表" size="small">
                            <Table dataSource={pois} columns={columns} rowKey="id" pagination={false} />
                        </Card>
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
}