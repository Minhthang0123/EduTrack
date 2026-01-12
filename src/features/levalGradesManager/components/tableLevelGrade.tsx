import { Table, Button, Popconfirm, Tag, Space, Modal } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import React from "react";
import type { LevelGrade } from "../domain/entities/levalGrades";

interface ITableProps {
    listLevelGrades: LevelGrade[];
    onDelete: (id: string) => void; 
	onEdit: (item: LevelGrade) => void;
}

export default class TableLevelGrade extends React.Component<ITableProps> {


	confirmDelete = (record: LevelGrade) => {
        Modal.confirm({
            title: 'Xác nhận xóa khối lớp',
            icon: <ExclamationCircleOutlined />,
            content: `Bạn có chắc chắn muốn xóa "${record.name}" không? Các lớp học thuộc khối này có thể bị ảnh hưởng.`,
            okText: 'Xóa ngay',
            okType: 'danger',
            cancelText: 'Hủy',
            centered: true, 
            onOk: () => {
                this.props.onDelete(record.id);
            },
        });
    };
	
    render() {
        const columns = [
            { title: 'Tên khối', dataIndex: 'name', key: 'name' },
			{
				title: 'Thao tác',
				key: 'action',
				width: 120,
				render: (record: LevelGrade) => (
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
                            onClick={() => this.confirmDelete(record)}
                        />
					</Space>
				),
			}
        ];

        return <Table columns={columns} dataSource={this.props.listLevelGrades} rowKey="id" />;
    }
}