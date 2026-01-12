import type { QueryDocumentSnapshot } from "firebase/firestore";
import type { Class } from "../../domain/entities/class";

export class ClassModel implements Class {
    id: string;
    name: string;
    levelGradeId: string;
    description?: string;

    constructor(id: string, name: string, levelGradeId: string, description?: string) {
        this.id = id;
        this.name = name;
        this.levelGradeId = levelGradeId;
        this.description = description;
    }

    static fromStore(doc: QueryDocumentSnapshot): ClassModel {
        const data = doc.data();
        return new ClassModel(
            doc.id,
            data.name ?? '',
            data.levelGradeId ?? '',
            data.description ?? '',
        );
    }

    toJson(): Record<string, any> {
        return {
            name: this.name,
            levelGradeId: this.levelGradeId,
            description: this.description ?? '',
        };
    }

    static fromEntity(e: Class): ClassModel {
        return new ClassModel(
            e.id,
            e.name,
            e.levelGradeId,
            e.description,
        );
    }
}