import { Request, Response } from "express";
import User from "../../../models/user.model";
import md5 from "md5";
import { generateRandomString } from "../../../helpers/generate";

//[POST] /api/v1/users/register
export const register = async (req: Request, res: Response) => {
  try {
    const exitsEmail = await User.findOne({
      deleted: false,
      email: req.body.email,
    });
    if (exitsEmail) {
      res.json({
        code: 400,
        message: "Email đã tồn tại!",
      });
    } else {
      req.body.password = md5(req.body.password);
      req.body.tokenUser = generateRandomString(20);
      const user = new User({
        fullName: req.body.fullName,
        email: req.body.email,
        password: req.body.password,
        tokenUser: req.body.tokenUser,
      });
      await user.save();
      const tokenUser = user.tokenUser;
      res.json({
        code: 200,
        message: "Đăng ký thành công!",
        tokenUser: tokenUser,
      });
    }
  } catch (error) {
    res.json({
      code: 400,
      message: "Đăng ký thất bại!",
    });
  }
};

//[POST] /api/v1/users/login
export const login = async (req: Request, res: Response) => {
  try {
    const exitsEmail = await User.findOne({
      deleted: false,
      email: req.body.email,
    });
    if (!exitsEmail) {
      res.json({
        code: 400,
        message: "Email không tồn tại!",
      });
    }
    if (md5(req.body.password) != exitsEmail.password) {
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
  } catch (error) {
    res.json({
      code: 400,
      message: "Đăng nhập thất bại!",
    });
  }
};

//[GET] /api/v1/users/detail
export const detail = async (req: Request, res: Response) => {
  try {
    res.json({
      code: 200,
      message: "Thành công!",
      info: res.locals.user,
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Thất bại!",
    });
  }
};
