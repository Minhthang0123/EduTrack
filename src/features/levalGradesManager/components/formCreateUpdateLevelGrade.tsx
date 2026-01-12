import { Button, Card, Form, Input, InputNumber, Row, Space } from "antd";
import React from "react";
import type { LevelGrade } from "../domain/entities/levalGrades";

interface IFormCreateUpdateProps {
    onCancel(): void;
    // Nhận hàm onSave từ cha để xử lý cả thêm/sửa
    onSave(data: any): Promise<void>; 
    initialData?: LevelGrade | null;
}

export default class FormCreateUpdate extends React.Component<IFormCreateUpdateProps> {
    formRef = React.createRef<any>();

    // Tự động điền dữ liệu vào Form khi nhấn nút Sửa
    componentDidUpdate(prevProps: IFormCreateUpdateProps) {
        // Nếu dữ liệu ban đầu thay đổi (từ null sang có data hoặc ngược lại)
        if (this.props.initialData !== prevProps.initialData) {
            if (this.props.initialData) {
                // Đổ dữ liệu cũ vào các ô Input
                this.formRef.current?.setFieldsValue({
                    name: this.props.initialData.name,
                    level: this.props.initialData.level
                });
            } else {
                // Nếu là thêm mới thì xóa trắng form
                this.formRef.current?.resetFields();
            }
        }
    }

    handleFinish = async () => {
        try {
            // Validate dữ liệu từ Form
            const values = await this.formRef.current?.validateFields();
            // Gửi dữ liệu lên file cha (index.tsx) để xử lý tiếp
            await this.props.onSave(values);
            // Sau khi lưu xong thì xóa trắng form
            this.formRef.current?.resetFields();
        } catch (error) {
            console.error("Validate failed:", error);
        }
    }

    render() {
        const { initialData } = this.props;

        return (
            <Card title={initialData ? "Sửa khối lớp" : "Thêm mới khối lớp"}>
                <Form layout="vertical" ref={this.formRef} style={{ width: "100%" }}>
                    <Form.Item 
                        label='Tên khối' 
                        name='name' 
                        rules={[{ required: true, message: 'Vui lòng nhập tên khối!' }]}
                    >
                        <Input placeholder="Ví dụ: Khối 10" />
                    </Form.Item>
                    
                    <Form.Item 
                        label='Số thứ tự khối (Level)' 
                        name='level' 
                        rules={[{ required: true, message: 'Vui lòng nhập số khối!' }]}
                    >
                        <InputNumber style={{ width: "100%" }} placeholder="Ví dụ: 10" />
                    </Form.Item>
                </Form>

                <Row justify='center' style={{ marginTop: 16 }}>
                    <Space>
                        <Button onClick={this.props.onCancel}>Hủy</Button>
                        <Button type="primary" onClick={this.handleFinish}>
                            {initialData ? "Cập nhật" : "Lưu"}
                        </Button>
                    </Space>
                </Row>
            </Card>
        );
    }
}