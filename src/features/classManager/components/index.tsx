import { Button, Card, Col, Row, message } from "antd";
import { PlusOutlined, LoadingOutlined } from "@ant-design/icons";
import React from "react";

// Import UI
import TableClass from "./tableClass";
import FormCreateUpdateClass from "./formCreateUpdateClass";

// Import Class Logic
import { ClassRemoteDataSource } from "../data/data/classRemoteDataSource"; 
import { ClassRepository } from "../data/repositories/classRepository";
import { GetClasses } from "../domain/usecases/getClasses";
import { CreateClass } from "../domain/usecases/createClass";
import { DeleteClass } from "../domain/usecases/deleteClass";
import { UpdateClass } from "../domain/usecases/updateClass";


// Import LevelGrade Logic (Chỉ dùng để lấy data đổ vào Select)
import { LevelGradeRemoteDataSource } from "../../levalGradesManager/data/data/levelGradeRemoteDataSource";
import { LevelGradeRepository } from "../../levalGradesManager/data/repositories/levelGradeRepositorie";
import { GetLevelGrades } from "../../levalGradesManager/domain/usecases/getLevelGradde"; 

// Types
import type { Class } from "../domain/entities/class";
import type { LevelGrade } from "../../levalGradesManager/domain/entities/levalGrades";

export default class ClassManager extends React.Component {
    // Đổi tên state cho đồng nhất
    state = { 
        span: 24, 
        isLoading: false, 
        listClasses: [] as Class[], 
        listGrades: [] as LevelGrade[],// Rút gọn thành listGrades
		selectedClass: null as Class | null // Lưu lớp đang được chọn để sửa
    }

    // Khởi tạo các UseCase của Class
    private classRepo = new ClassRepository(new ClassRemoteDataSource());
    private getClassesUC = new GetClasses(this.classRepo);
    private createClassUC = new CreateClass(this.classRepo);
    private deleteClassUC = new DeleteClass(this.classRepo);
	private updateClassUC = new UpdateClass(this.classRepo);

    // Khởi tạo UseCase lấy Khối
    private gradeRepo = new LevelGradeRepository(new LevelGradeRemoteDataSource());
    private getGradesUC = new GetLevelGrades(this.gradeRepo);

    componentDidMount = async () => await this.loadData();

    loadData = async () => {
        this.setState({ isLoading: true });
        try {
            // Gọi song song 2 UseCase
            const [classes, grades] = await Promise.all([
                this.getClassesUC.getAll(), 
                this.getGradesUC.getAll() 
            ]);
            this.setState({ 
                listClasses: classes, 
                listGrades: grades 
            });
        } catch (e) { 
            message.error("Lỗi tải dữ liệu"); 
        } finally { 
            this.setState({ isLoading: false }); 
        }
    }

	handleEdit = (item: Class) => {
        this.setState({ span: 12, selectedClass: item });
    }

	handleSave = async (values: any) => {
		try {
			this.setState({ isLoading: true });
			
			// Nếu có selectedClass nghĩa là đang ở chế độ SỬA
			if (this.state.selectedClass) {
				const id = this.state.selectedClass.id; // Lấy ID từ state
				
				// QUAN TRỌNG: Gọi UseCase Update và truyền ID + Dữ liệu mới
				await this.updateClassUC.update(id, values); 
				message.success("Cập nhật lớp học thành công");
			} else {
				// Chế độ THÊM MỚI
				await this.createClassUC.create(values);
				message.success("Thêm lớp học thành công");
			}
	
			await this.loadData(); // Tải lại bảng
			this.setState({ span: 24, selectedClass: null }); // Đóng form và reset
		} catch (e) {
			console.error(e);
			message.error("Lỗi: Không thể lưu dữ liệu!");
		} finally {
			this.setState({ isLoading: false });
		}
	}


    handleDeleteClass = async (id: string) => {
        try {
            this.setState({ isLoading: true });
            await this.deleteClassUC.delete(id);
            message.success("Đã xóa lớp học");
            await this.loadData();
        } catch (e) {
            message.error("Lỗi khi xóa lớp");
        } finally {
            this.setState({ isLoading: false });
        }
    }

	render() {
        const { span, listClasses, listGrades, selectedClass } = this.state;
        return (
            <Card title="Quản lý Lớp học">
                <Row justify='end' style={{ marginBottom: 16 }}>
                    <Button type="primary" onClick={() => this.setState({ span: 12, selectedClass: null })}>
                        Thêm lớp 
                    </Button>
                </Row>
                <Row gutter={16}>
                    <Col span={span}>
                        <TableClass 
                            listClasses={listClasses} 
                            listLevelGrades={listGrades} 
                            onDelete={this.handleDeleteClass}
                            onEdit={this.handleEdit} 
                        />
                    </Col>
                    {span === 12 && (
                        <Col span={12}>
                            <FormCreateUpdateClass 
                                levelGrades={listGrades} 
                                initialData={selectedClass} 
                                onCancel={() => this.setState({ span: 24, selectedClass: null })} 
                                onSave={this.handleSave} 
                            />
                        </Col>
                    )}
                </Row>
            </Card>
        );
    }
}