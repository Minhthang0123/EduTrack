import { Button, Card, Col, message, Row } from "antd";
import React from "react";
import TableLevelGrade from "./tableLevelGrade";
import FormCreateUpdate from "./formCreateUpdateLevelGrade";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { LevelGradeRemoteDataSource } from "../data/data/levelGradeRemoteDataSource";
import { LevelGradeRepository } from "../data/repositories/levelGradeRepositorie";
import { GetLevelGrades } from "../domain/usecases/getLevelGradde";
import type { LevelGrade } from "../domain/entities/levalGrades";
import { CreateLevelGrade } from "../domain/usecases/createLevelGrade";
import { DeleteLevelGrade } from "../domain/usecases/deleteLevelGrade"; 
import { UpdateLevelGrade } from "../domain/usecases/updateLevelGrade";

interface ILevelGradeManagerProps {}

export default class LevelGradeManager extends React.Component<ILevelGradeManagerProps> {
    state = {
        span: 24,
        isLoading: false,
        selectedGrade: null as LevelGrade | null, // Lưu khối đang được chọn để sửa
    }

    // Khởi tạo các lớp Logic
    remote = new LevelGradeRemoteDataSource();
    repo = new LevelGradeRepository(this.remote);
    
    getLevelGradesUC = new GetLevelGrades(this.repo);
    createLevelGradesUC = new CreateLevelGrade(this.repo);
    deleteLevelGradeUC = new DeleteLevelGrade(this.repo);
    updateLevelGradeUC = new UpdateLevelGrade(this.repo); // Thêm UseCase cập nhật

    listLevelGrades: LevelGrade[] = [];

    loadData = async () => {
        this.setState({ isLoading: true });
        this.listLevelGrades = await this.getLevelGradesUC.getAll();
        this.setState({ isLoading: false });
    }

    componentDidMount = async () => {
        await this.loadData();
    }

    // Mở form ở chế độ Thêm mới
    openFormCreate = () => {
        this.setState({ span: 12, selectedGrade: null });
    }

    // Mở form ở chế độ Sửa (được gọi từ Table)
    handleEdit = (item: LevelGrade) => {
        this.setState({ span: 12, selectedGrade: item });
    }

    handleDelete = async (id: string) => {
        try {
            this.setState({ isLoading: true });
            await this.deleteLevelGradeUC.delete(id);
            message.success("Xóa khối lớp thành công");
            await this.loadData();
        } catch (error) {
            message.error("Lỗi khi xóa dữ liệu");
        } finally {
            this.setState({ isLoading: false });
        }
    }

    // Hàm lưu tổng hợp (Dùng cho cả Thêm và Sửa)
    handleSave = async (values: any) => {
        try {
            this.setState({ isLoading: true });
            if (this.state.selectedGrade) {
                // Nếu có selectedGrade thì gọi Update
                await this.updateLevelGradeUC.update(this.state.selectedGrade.id, values);
                message.success("Cập nhật khối lớp thành công");
            } else {
                // Ngược lại gọi Create
                await this.createLevelGradesUC.create(values);
                message.success("Thêm mới khối lớp thành công");
            }
            await this.loadData();
            this.setState({ span: 24, selectedGrade: null });
        } catch (error) {
            message.error("Lỗi khi lưu dữ liệu");
        } finally {
            this.setState({ isLoading: false });
        }
    }

    render() {
        return (
            this.state.isLoading ? 
            <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
                <LoadingOutlined style={{ fontSize: 24 }} />
            </div> :
            <Card title="Quản lý Khối lớp">
                <Row justify='end' style={{ marginBottom: 16 }}>
                    <Button onClick={this.openFormCreate} type="primary" disabled={this.state.span === 12 && !this.state.selectedGrade}>
                        <PlusOutlined /> Thêm mới khối
                    </Button>
                </Row>
                <Row gutter={8}>
                    <Col span={this.state.span}>
                        <TableLevelGrade 
                            listLevelGrades={this.listLevelGrades} 
                            onDelete={this.handleDelete}
                            onEdit={this.handleEdit} // Truyền hàm sửa xuống Table
                        />
                    </Col>
                    {this.state.span === 12 && (
                        <Col span={12}>
                            <FormCreateUpdate 
                                initialData={this.state.selectedGrade} // Truyền data cũ vào form
                                onCancel={() => this.setState({ span: 24, selectedGrade: null })} 
                                onSave={this.handleSave}
                            />
                        </Col>
                    )}
                </Row>
            </Card>
        )
    }
}