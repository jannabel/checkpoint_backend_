"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVisitTypeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_visit_type_dto_1 = require("./create-visit-type.dto");
class UpdateVisitTypeDto extends (0, mapped_types_1.PartialType)(create_visit_type_dto_1.CreateVisitTypeDto) {
}
exports.UpdateVisitTypeDto = UpdateVisitTypeDto;
//# sourceMappingURL=update-visit-type.dto.js.map