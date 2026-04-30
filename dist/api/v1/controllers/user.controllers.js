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
exports.detail = exports.login = exports.register = void 0;
const user_model_1 = __importDefault(require("../../../models/user.model"));
const md5_1 = __importDefault(require("md5"));
const generate_1 = require("../../../helpers/generate");
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const exitsEmail = yield user_model_1.default.findOne({
            deleted: false,
            email: req.body.email,
        });
        if (exitsEmail) {
            res.json({
                code: 400,
                message: "Email đã tồn tại!",
            });
        }
        else {
            req.body.password = (0, md5_1.default)(req.body.password);
            req.body.tokenUser = (0, generate_1.generateRandomString)(20);
            const user = new user_model_1.default({
                fullName: req.body.fullName,
                email: req.body.email,
                password: req.body.password,
                tokenUser: req.body.tokenUser,
            });
            yield user.save();
            const tokenUser = user.tokenUser;
            res.json({
                code: 200,
                message: "Đăng ký thành công!",
                tokenUser: tokenUser,
            });
        }
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Đăng ký thất bại!",
        });
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const exitsEmail = yield user_model_1.default.findOne({
            deleted: false,
            email: req.body.email,
        });
        if (!exitsEmail) {
            res.json({
                code: 400,
                message: "Email không tồn tại!",
            });
        }
        if ((0, md5_1.default)(req.body.password) != exitsEmail.password) {
            res.json({
                code: 400,
                message: "Mật khẩu không đúng!",
            });
        }
        const tokenUser = exitsEmail.tokenUser;
        res.json({
            code: 200,
            message: "Đăng nhập thành công!",
            tokenUser: tokenUser,
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Đăng nhập thất bại!",
        });
    }
});
exports.login = login;
const detail = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.json({
            code: 200,
            message: "Thành công!",
            info: res.locals.user,
        });
    }
    catch (error) {
        res.json({
            code: 400,
            message: "Thất bại!",
        });
    }
});
exports.detail = detail;
