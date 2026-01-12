import { Table, Tag, Button, Popconfirm, Space, Modal } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons"; 
import React from "react";
import type { Class } from "../domain/entities/class";
import type { LevelGrade } from "../../levalGradesManager/domain/entities/levalGrades";

interface ITableClassProps {
    listClasses: Class[];
    listLevelGrades: LevelGrade[];
    onDelete: (id: string) => void; 
    onEdit: (item: Class) => void; 
}

export default class TableClass extends React.Component<ITableClassProps> {

    showDeleteConfirm = (record: Class) => {
        Modal.confirm({
            title: 'Xác nhận xóa lớp học',
            icon: <ExclamationCircleOutlined />,
            content: `Bạn có chắc chắn muốn xóa lớp ${record.name} không? Hành động này không thể hoàn tác.`,
            okText: 'Xóa ngay',
            okType: 'danger',
            cancelText: 'Hủy',
            centered: true, 
            maskClosable: true, 
            onOk: () => {
                this.props.onDelete(record.id);
            },
        });
    };
    
    render() {
        const columns = [
            {
                title: 'Tên lớp',
                dataIndex: 'name',
                key: 'name',
            },
            {
                title: 'Khối lớp',
                key: 'levelGrade',
                render: (record: Class) => {
                    const grade = (this.props.listLevelGrades || []).find(g => g.id === record.levelGradeId);
                    return <Tag color="blue">{grade ? grade.name : 'Chưa xác định'}</Tag>
                }
            },
            {
                title: 'Thao tác',
                key: 'action',
                width: 120,
                render: (record: Class) => (
                    <Space>
                        <Button 
                            type="text" 
                            icon={<EditOutlined />} 
                            onClick={() => this.props.onEdit(record)} 
                        />
                        <Button 
                            type="text" 
                            danger 
                            icon={<DeleteOutlined />} 
                            onClick={() => this.showDeleteConfirm(record)}
                        />
                    </Space>
                ),
            }
        ];

        return <Table columns={columns} dataSource={this.props.listClasses} rowKey="id" />;
    }
}