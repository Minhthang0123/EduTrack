import type { IClassRepository } from "../repositories/iClassRepository";

export class UpdateClass {
    classRepository: IClassRepository;
    constructor(classRepository: IClassRepository) {
        this.classRepository = classRepository;
    }
    async update(id: string, classData: any): Promise<void> {
        return await this.classRepository.updateClass(id, classData);
    }
}