import { useEffect, useState } from "react";
import Papa from 'papaparse';
import { Upload, Table, Button, Checkbox, Select, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
export default function ExcelToSql(props) {
    const [excelData, setExcelData] = useState([]);
    const [columns, setColumns] = useState([]);
    // const [fieldConfig, setFieldConfig] = useState([]);

    useEffect(() => getData(), []);

    const getData = () => { };

    const downloadCSV = (data) => {
        const csv = Papa.unparse(data);
        const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' }); // \ufeff 防止 Excel 打开中文乱码
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);

        link.setAttribute("href", url);
        link.setAttribute("download", "processed_data.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    const getType = (col)=>{
        let sql = null;
        switch(col.fieldType){
            case "timestamp":
                sql = `${col.key} timestamp NULL`
                break;
            case "boolean":
                sql = `${col.key} boolean NULL`
                break;
            case "varchar":
                sql = `${col.key} varchar NULL`
                break;
            case "float8":
                sql = `${col.key} json NULL`
                break;
            case "json":
                sql = `${col.key} timestamp NULL`
                break;
            case "geometry":
                sql = `${col.key} public.geometry(geometry, 4326) NULL`
                break;
            default: 
                sql = `${col.key} varchar NULL`
        }
        return sql;
    }

    const ddlSql = (cols) => {
        const colsSql = cols.map(col=>getType(col)).join(",");
        return `CREATE TABLE public.d_data_file (fid serial4 NOT NULL,${colsSql} CONSTRAINT d_data_file_pkey PRIMARY KEY (fid));`
    }
    const insertSql = () => {
        return `INSERT INTO public.d_data_order
(fid, batch_id, created_date, order_no, store_global_id, store_name, store_distance, city_name, order_date, order_day, order_amount, channel_type, delivery_provider, block_id, delivery_time, is_subscribe, is_return, status, geom, nearest_store_id, nearest_store_name, nearest_store_distance, delivery_no, delivery_tracking, updated_date, ext_1, ext_2, ext_3)
VALUES(9, '20260104', '2026-01-04 15:03:23.741', '72057616179159286', '49703', '南京金融城店', 1023.0, '南京市', '2026-04-20 09:58:20.000', '2026-04-20', 49, 'mtmod', 'MT', '320093651', 26.6333, 0, 0, 5, 'SRID=4326;POINT (118.721938 31.993964)'::public.geometry, '20062', '南京华灯坊店', 582.0, NULL, NULL, '2026-01-05 15:13:11.956', NULL, NULL, NULL);`
    }
    const downLoadSql = (e, field) => {
        const checkedCol = columns.filter(f=>f.checked);
        const sslSqls = ddlSql(checkedCol);
        console.log(sslSqls);
        const insertSqls = insertSql(checkedCol);
    }

    const onChecked = (e, field) => {
        const newCol = columns.map(item => item.key === field ? Object.assign({}, item, { checked: e.target.checked }) : item);
        setColumns(newCol);
    }

    const onChange = (e, field) => {
        const newCol = columns.map(item => item.key === field ? Object.assign({}, item, { fieldType: e }) : item);
        setColumns(newCol);
    }

    const getColumns = (columns) => {
        return columns.map(item => {
            return {
                title: item,
                dataIndex: item,
                key: item,
                checked: true,
                fieldType: "varchar"
            }
        });
    }

    const parseExcel = (file) => {
        Papa.parse(file,
            {
                header: true,         // 直接将第一行解析为对象属性名
                skipEmptyLines: true, // 自动跳过空行
                encoding: "UTF-8",    // 解决中文乱码
                complete: async function (results) {
                    console.log(results);
                    let { data, errors, meta } = results;
                    let { fields = [] } = meta;
                    setColumns(getColumns(fields));
                    setExcelData(data);
                    // const processedData = [];
                    // for (let row of data) {
                    //     processedData.push(row);
                    // }
                }
            });
    }

    const uploadProps = {
        name: 'file',
        headers: {
            authorization: 'authorization-text',
        },
        onChange(info) {
            if (info.event) {
                parseExcel(info.file.originFileObj);
            }
        },
        progress: {
            strokeColor: {
                '0%': '#108ee9',
                '100%': '#87d068',
            },
            strokeWidth: 3,
            format: (percent) => percent && `${Number.parseFloat(percent.toFixed(2))}%`,
        },
    };
    return <div className="excel-to-sql-main">
        <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>上传excel</Button>
        </Upload>
        <Button onClick={downLoadSql}>下载sql</Button>
        <Table bordered key={"site_featureid"} columns={columns.map(col => ({
            ...col,
            title: (<div style={{ display: "flex" }}>
                <Checkbox checked={col.checked} onChange={(e) => onChecked(e, col.key)}></Checkbox>
                <span>{col.title}</span>
                <Select
                    size="small"
                    value={col.fieldType}
                    style={{ width: 80 }}
                    onChange={(e) => onChange(e, col.key)}
                    options={[
                        { value: 'varchar', label: '字符' },
                        { value: 'float8', label: '数值', disabled: true },
                        { value: 'timestamp', label: '日期' },
                        { value: 'boolean', label: '布尔' },
                        { value: 'json', label: 'json' },
                        { value: 'geometry', label: '几何' },
                    ]}
                />
            </div>),
        }))} dataSource={excelData} />
    </div>
}