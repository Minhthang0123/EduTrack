import type { Class } from "../../domain/entities/class";
import type { IClassRepository } from "../../domain/repositories/iClassRepository";
import type { IClassRemoteDataSource } from "../data/classRemoteDataSource";
import { ClassModel } from "../models/classModel";

export class ClassRepository implements IClassRepository {
    private remoteDataSource: IClassRemoteDataSource;

    constructor(remoteDataSource: IClassRemoteDataSource) {
        this.remoteDataSource = remoteDataSource;
    }

    async getClasses(): Promise<Class[]> {
        return await this.remoteDataSource.getClasses();
    }

    async createClass(classData: Class): Promise<void> {
        // Chuyển từ Entity sang Model trước khi gửi xuống Remote
        const model = ClassModel.fromEntity(classData);
        return await this.remoteDataSource.createClass(model);
    }

    async updateClass(id: string, classData: Class): Promise<void> {
        const model = ClassModel.fromEntity(classData);
        return await this.remoteDataSource.updateClass(id, model);
    }

    async deleteClass(id: string): Promise<void> {
        return await this.remoteDataSource.deleteClass(id);
    }
}