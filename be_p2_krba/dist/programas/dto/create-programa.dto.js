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
exports.CreateProgramaDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateProgramaDto {
    idNivelAcademico;
    nombre;
    descripcion;
    version;
    duracionMeses;
    costo;
    fechaInicio;
    areaConocimiento;
    estado;
}
exports.CreateProgramaDto = CreateProgramaDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsDefined)({ message: 'El id del nivel academico es obligatorio' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'El id del nivel academico debe ser un numero entero' }),
    (0, class_validator_1.Min)(1, { message: 'El id del nivel academico debe ser un numero entero positivo' }),
    __metadata("design:type", Number)
], CreateProgramaDto.prototype, "idNivelAcademico", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre es obligatorio' }),
    (0, class_validator_1.IsString)({ message: 'El nombre debe ser una cadena de texto' }),
    (0, class_validator_1.MaxLength)(100, { message: 'El nombre no puede tener mas de 100 caracteres' }),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    __metadata("design:type", String)
], CreateProgramaDto.prototype, "nombre", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La descripcion es obligatoria' }),
    (0, class_validator_1.IsString)({ message: 'La descripcion debe ser una cadena de texto' }),
    (0, class_validator_1.MaxLength)(2000, { message: 'La descripcion no puede tener mas de 2000 caracteres' }),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    __metadata("design:type", String)
], CreateProgramaDto.prototype, "descripcion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsDefined)({ message: 'La version es obligatoria' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'La version debe ser un numero entero' }),
    (0, class_validator_1.Min)(1, { message: 'La version debe ser un numero entero positivo' }),
    __metadata("design:type", Number)
], CreateProgramaDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsDefined)({ message: 'La duracion en meses es obligatoria' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'La duracion en meses debe ser un numero entero' }),
    (0, class_validator_1.Min)(1, { message: 'La duracion en meses debe ser un numero entero positivo' }),
    __metadata("design:type", Number)
], CreateProgramaDto.prototype, "duracionMeses", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsDefined)({ message: 'El costo es obligatorio' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'El costo debe ser un numero valido' }),
    (0, class_validator_1.Min)(0, { message: 'El costo no puede ser negativo' }),
    __metadata("design:type", Number)
], CreateProgramaDto.prototype, "costo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La fecha de inicio es obligatoria' }),
    (0, class_validator_1.IsDateString)({}, { message: 'La fecha de inicio no es valida' }),
    __metadata("design:type", String)
], CreateProgramaDto.prototype, "fechaInicio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['Derecho', 'Educacion', 'Ingenieria', 'Salud'] }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El area de conocimiento es obligatoria' }),
    (0, class_validator_1.IsIn)(['Derecho', 'Educacion', 'Ingenieria', 'Salud'], {
        message: 'El area de conocimiento no es valida',
    }),
    __metadata("design:type", String)
], CreateProgramaDto.prototype, "areaConocimiento", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['En Planificación', 'En curso', 'Finalizado'] }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El estado es obligatorio' }),
    (0, class_validator_1.IsIn)(['En Planificación', 'En curso', 'Finalizado'], { message: 'El estado no es valido' }),
    __metadata("design:type", String)
], CreateProgramaDto.prototype, "estado", void 0);
//# sourceMappingURL=create-programa.dto.js.map