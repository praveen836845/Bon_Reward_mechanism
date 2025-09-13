"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardStatus = exports.RewardProvider = exports.RewardType = exports.BillStatus = void 0;
var BillStatus;
(function (BillStatus) {
    BillStatus["PENDING"] = "pending";
    BillStatus["PAID"] = "paid";
    BillStatus["OVERDUE"] = "overdue";
})(BillStatus || (exports.BillStatus = BillStatus = {}));
var RewardType;
(function (RewardType) {
    RewardType["GIFT_CARD"] = "gift_card";
})(RewardType || (exports.RewardType = RewardType = {}));
var RewardProvider;
(function (RewardProvider) {
    RewardProvider["AMAZON"] = "Amazon";
    RewardProvider["STARBUCKS"] = "Starbucks";
    RewardProvider["TARGET"] = "Target";
})(RewardProvider || (exports.RewardProvider = RewardProvider = {}));
var RewardStatus;
(function (RewardStatus) {
    RewardStatus["ACTIVE"] = "active";
    RewardStatus["REDEEMED"] = "redeemed";
})(RewardStatus || (exports.RewardStatus = RewardStatus = {}));
//# sourceMappingURL=index.js.map