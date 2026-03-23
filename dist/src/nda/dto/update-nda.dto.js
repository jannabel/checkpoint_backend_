"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateNdaDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_nda_dto_1 = require("./create-nda.dto");
class UpdateNdaDto extends (0, mapped_types_1.PartialType)(create_nda_dto_1.CreateNdaDto) {
}
exports.UpdateNdaDto = UpdateNdaDto;
//# sourceMappingURL=update-nda.dto.js.map