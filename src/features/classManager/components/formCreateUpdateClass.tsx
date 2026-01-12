import { Button, Card, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import type { Class } from "../domain/entities/class";
import type { LevelGrade } from "../../levalGradesManager/domain/entities/levalGrades";

interface IFormCreateUpdateProps {
    onCancel(): void;
    levelGrades: LevelGrade[];
    onSave(data: any): Promise<void>;
    initialData?: Class | null; 
}

export default class FormCreateUpdateClass extends React.Component<IFormCreateUpdateProps> {
    formRef = React.createRef<any>();

    componentDidMount() {
        if (this.props.initialData) {
            this.fillFormData(this.props.initialData);
        }
    }

    componentDidUpdate(prevProps: IFormCreateUpdateProps) {
        if (this.props.initialData !== prevProps.initialData) {
            if (this.props.initialData) {
                this.fillFormData(this.props.initialData);
            } else {
                this.formRef.current?.resetFields();
            }
        }
    }   

    // Hàm bổ trợ để đổ dữ liệu vào ô Input một cách an toàn
    fillFormData = (data: Class) => {
        // Dùng setTimeout cực ngắn để đảm bảo formRef đã gắn kết hoàn toàn với UI
        setTimeout(() => {
            if (this.formRef.current) {
                this.formRef.current.setFieldsValue({
                    name: data.name,
                    levelGradeId: data.levelGradeId
                });
            }
        }, 50);
    }

    render() {
        const { initialData, levelGrades, onCancel, onSave } = this.props;

        return (
            <Card 
                title={initialData ? "Sửa lớp học" : "Thêm lớp học"} 
                bordered={true}
                style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            >
                <Form 
                    layout="vertical" 
                    ref={this.formRef} 
                    onFinish={onSave}
                    autoComplete="off"
                >
                    <Form.Item 
                        label='Tên lớp' 
                        name='name' 
                        rules={[{ required: true, message: 'Vui lòng nhập tên lớp!' }]}
                    >
                        <Input placeholder="Ví dụ: 10A1" />
                    </Form.Item>

                    <Form.Item 
                        label='Thuộc khối' 
                        name='levelGradeId' 
                        rules={[{ required: true, message: 'Vui lòng chọn khối lớp!' }]}
                    >
                        <Select placeholder="-- Chọn khối --">
                            {levelGrades.map(lg => (
                                <Select.Option key={lg.id} value={lg.id}>
                                    {lg.name}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Row justify='center' style={{ marginTop: 20 }}>
                        <Space size="middle">
                            <Button onClick={onCancel}>
                                Hủy
                            </Button>
                            <Button type="primary" htmlType="submit">
                                {initialData ? "Cập nhật" : "Lưu lớp"}
                            </Button>
                        </Space>
                    </Row>
                </Form>
            </Card>
        );
    }
}