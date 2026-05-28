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
exports.NivelesAcademicosController = void 0;
const common_1 = require("@nestjs/common");
const niveles_academicos_service_1 = require("./niveles-academicos.service");
const swagger_1 = require("@nestjs/swagger");
let NivelesAcademicosController = class NivelesAcademicosController {
    nivelesService;
    constructor(nivelesService) {
        this.nivelesService = nivelesService;
    }
    findAll() {
        return this.nivelesService.findAll();
    }
};
exports.NivelesAcademicosController = NivelesAcademicosController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener todos los niveles académicos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NivelesAcademicosController.prototype, "findAll", null);
exports.NivelesAcademicosController = NivelesAcademicosController = __decorate([
    (0, swagger_1.ApiTags)('niveles-academicos'),
    (0, common_1.Controller)('niveles-academicos'),
    __metadata("design:paramtypes", [niveles_academicos_service_1.NivelesAcademicosService])
], NivelesAcademicosController);
//# sourceMappingURL=niveles-academicos.controller.js.map