import { SettingOutlined } from "@ant-design/icons";
import { Button, Divider, Modal, Select } from "antd";
import React from "react";
import ClassManager from "./index"; // Đảm bảo file chính tên là index.tsx
import type { Class } from "../domain/entities/class";
import { ClassRemoteDataSource } from "../data/data/classRemoteDataSource";
import { ClassRepository } from "../data/repositories/classRepository";
import { GetClasses } from "../domain/usecases/getClasses";

interface ISelectClassProps {
    onSelectClass(classId: string): void; 
    placeholder?: string;
    value?: any; // Thêm để antd Form nhận diện được
}

export default class SelectClass extends React.Component<ISelectClassProps> {
    state = {
        visibleModalManager: false,
        isLoading: false,
        options: [] as { value: string; label: string }[],
    }

    remote = new ClassRemoteDataSource();
    repo = new ClassRepository(this.remote);
    getClassesUC = new GetClasses(this.repo);

    componentDidMount = async () => {
        await this.fetchClasses();
    }

    fetchClasses = async () => {
        this.setState({ isLoading: true });
        try {
            const list = await this.getClassesUC.getAll(); 
            const options = list.map((item: Class) => ({
                value: item.id,
                label: item.name,
            }));
            this.setState({ options });
        } catch (error) {
            console.error("Lỗi:", error);
        } finally {
            this.setState({ isLoading: false });
        }
    }

    render() {
        return (
            <>
                <Select
                    showSearch
                    loading={this.state.isLoading}
                    placeholder={this.props.placeholder || "Chọn lớp học"}
                    style={{ width: '100%' }}
                    optionFilterProp="label"
                    options={this.state.options}
                    value={this.props.value}
                    onChange={this.props.onSelectClass}
                    dropdownRender={(menu) => (
                        <>
                            {menu}
                            <Divider style={{ margin: '4px 0' }} />
                            <Button type="link" block icon={<SettingOutlined />} onClick={() => this.setState({visibleModalManager: true})}>
                                Quản lý lớp
                            </Button>
                        </>
                    )}
                />
                <Modal
                    open={this.state.visibleModalManager}
                    onCancel={() => {
                        this.setState({ visibleModalManager: false });
                        this.fetchClasses();
                    }}
                    footer={null} width={'80vw'} centered destroyOnClose
                >
                    <ClassManager />
                </Modal>
            </>
        );
    }
}