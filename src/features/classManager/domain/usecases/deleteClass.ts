import type { IClassRepository } from "../repositories/iClassRepository";

export class DeleteClass {
    classRepository: IClassRepository;
    constructor(classRepository: IClassRepository) {
        this.classRepository = classRepository;
    }
    async delete(id: string): Promise<void> {
        return await this.classRepository.deleteClass(id);
    }
}