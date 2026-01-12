import FirebaseRemoteData from "../../../../core/data/firebaseRemoteDataSource";
import { ClassModel } from "../models/classModel";

export interface IClassRemoteDataSource {
    getClasses(): Promise<ClassModel[]>;
    createClass(classData: ClassModel): Promise<void>;
    updateClass(id: string, classData: ClassModel): Promise<void>;
    deleteClass(id: string): Promise<void>;
}

export class ClassRemoteDataSource implements IClassRemoteDataSource {
    firebaseRemoteData: FirebaseRemoteData;

    constructor() {
        this.firebaseRemoteData = new FirebaseRemoteData();
        // Đặt tên collection trên Firestore là "classes"
        this.firebaseRemoteData.collectionName = "classes";
    }

    async createClass(classData: ClassModel): Promise<void> {
        await this.firebaseRemoteData.add({
            name: classData.name,
            levelGradeId: classData.levelGradeId, 
            description: classData.description || "",
        });
    }

    async deleteClass(id: string): Promise<void> {
        await this.firebaseRemoteData.delete(id);
    }

    async getClasses(): Promise<ClassModel[]> {
        const data = await this.firebaseRemoteData.getAlls();
        return data.map((item) => new ClassModel(
            item.id,
            item.name,
            item.levelGradeId,
            item.description
        ));
    }

    async updateClass(id: string, classData: ClassModel): Promise<void> {
        await this.firebaseRemoteData.update(id, {
            name: classData.name,
            levelGradeId: classData.levelGradeId,
            description: classData.description,
        });
    }
}