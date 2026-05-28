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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NivelAcademico = void 0;
const typeorm_1 = require("typeorm");
const programa_entity_1 = require("../../programas/entities/programa.entity");
let NivelAcademico = class NivelAcademico {
    id;
    nombre;
    descripcion;
    fechaCreacion;
    fechaModificacion;
    fechaEliminacion;
    programas;
};
exports.NivelAcademico = NivelAcademico;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], NivelAcademico.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: false }),
    __metadata("design:type", String)
], NivelAcademico.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], NivelAcademico.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'fecha_creacion' }),
    __metadata("design:type", Date)
], NivelAcademico.prototype, "fechaCreacion", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'fecha_modificacion' }),
    __metadata("design:type", Date)
], NivelAcademico.prototype, "fechaModificacion", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'fecha_eliminacion' }),
    __metadata("design:type", Date)
], NivelAcademico.prototype, "fechaEliminacion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => programa_entity_1.Programa, (programa) => programa.nivelAcademico),
    __metadata("design:type", Array)
], NivelAcademico.prototype, "programas", void 0);
exports.NivelAcademico = NivelAcademico = __decorate([
    (0, typeorm_1.Entity)('niveles_academicos')
], NivelAcademico);
//# sourceMappingURL=nivel-academico.entity.js.map