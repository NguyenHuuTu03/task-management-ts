"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.edit = exports.create = exports.changeMulti = exports.changeStatus = exports.detail = exports.index = void 0;
const tasks_model_1 = __importDefault(require("../../../models/tasks.model"));
const pagination_1 = __importDefault(require("../../../helpers/pagination"));
const search_1 = __importDefault(require("../../../helpers/search"));
const index = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const find = {
        deleted: false,
    };
    if (req.query.status) {
        find.status = req.query.status.toString();
    }
    const objectPagination = {
        currentPage: 1,
        limitItem: 2,
    };
    const countRecords = yield tasks_model_1.default.countDocuments();
    const pagination = (0, pagination_1.default)(objectPagination, req.query, countRecords);
    const objectSearch = (0, search_1.default)(req.query);
    if (req.query.keyword) {
        find.title = objectSearch.regex;
    }
    const sort = {};
    if (req.query.sortKey &&
        (req.query.sortValue == "asc" || req.query.sortValue == "desc")) {
        const sortKey = req.query.sortKey.toString();
        sort[sortKey] = req.query.sortValue;
    }
    const tasks = yield tasks_model_1.default.find(find)
        .sort(sort)
        .limit(pagination.limitItem)
        .skip(pagination.skipItem || 0);
    res.json({
        code: 200,
        message: "Thành công!",
        tasks: tasks,
    });
});
exports.index = index;
const detail = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const task = yield tasks_model_1.default.findOne({
        _id: id,
        deleted: false,
    });
    res.json({
        code: 200,
        message: "Thành công!",
        task: task,
    });
});
exports.detail = detail;
const changeStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id.toString();
        yield tasks_model_1.default.updateOne({
            _id: id,
        }, {
            status: req.body.status,
        });
        res.json({
            code: 200,
            message: "Cập nhật thành công!",
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Cập nhật thất bại!",
        });
    }
});
exports.changeStatus = changeStatus;
const changeMulti = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const ids = req.body.ids;
        const key = req.body.key;
        const value = req.body.value;
        switch (key) {
            case "status":
                yield tasks_model_1.default.updateMany({
                    _id: { $in: ids },
                }, {
                    status: value,
                });
                res.json({
                    code: 200,
                    message: "Cập nhật thành công!",
                });
                break;
            case "delete":
                yield tasks_model_1.default.updateMany({
                    _id: { $in: ids },
                }, {
                    deleted: value,
                    deletedAt: Date.now(),
                });
                res.json({
                    code: 200,
                    message: "Cập nhật thành công!",
                });
                break;
            default:
                res.json({
                    code: 400,
                    message: "Không tồn tại!",
                });
                break;
        }
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Cập nhật thất bại!",
        });
    }
});
exports.changeMulti = changeMulti;
const create = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = new tasks_model_1.default(req.body);
        yield task.save();
        res.json({
            code: 200,
            message: "Tạo mới thành công!",
            data: task,
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Tạo mới thất bại!",
        });
    }
});
exports.create = create;
const edit = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        yield tasks_model_1.default.updateOne({
            _id: id,
        }, req.body);
        res.json({
            code: 200,
            message: "Cập nhật thành công!",
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Cập nhật thất bại!",
        });
    }
});
exports.edit = edit;
const deleteTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        yield tasks_model_1.default.updateOne({
            _id: id,
        }, {
            deleted: true,
        });
        res.json({
            code: 200,
            message: "Xoá thành công!",
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Xoá thất bại!",
        });
    }
});
exports.deleteTask = deleteTask;
