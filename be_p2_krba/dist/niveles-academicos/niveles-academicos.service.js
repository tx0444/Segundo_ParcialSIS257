"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NivelesAcademicosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const nivel_academico_entity_1 = require("./entities/nivel-academico.entity");
const typeorm_2 = require("typeorm");
let NivelesAcademicosService = class NivelesAcademicosService {
    nivelesAcademicosRepository;
    constructor(nivelesAcademicosRepository) {
        this.nivelesAcademicosRepository = nivelesAcademicosRepository;
    }
    async onModuleInit() {
        const count = await this.nivelesAcademicosRepository.count();
        if (count === 0) {
            const niveles = [
                { nombre: 'Diplomado', descripcion: 'Programa de postgrado de corta duración' },
                { nombre: 'Especialidad', descripcion: 'Programa de profundización profesional' },
                { nombre: 'Maestría', descripcion: 'Programa de formación académica y de investigación' },
                { nombre: 'Doctorado', descripcion: 'Programa del más alto nivel académico e investigativo' },
            ];
            for (const nivel of niveles) {
                await this.nivelesAcademicosRepository.save(this.nivelesAcademicosRepository.create(nivel));
            }
            console.log('Niveles academicos inicializados correctamente.');
        }
    }
    async findAll() {
        return this.nivelesAcademicosRepository.find({ order: { nombre: 'ASC' } });
    }
};
exports.NivelesAcademicosService = NivelesAcademicosService;
exports.NivelesAcademicosService = NivelesAcademicosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(nivel_academico_entity_1.NivelAcademico)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], NivelesAcademicosService);
//# sourceMappingURL=niveles-academicos.service.js.map