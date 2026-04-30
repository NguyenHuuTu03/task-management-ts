import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  if (req.headers.authorization) {
    const tokenUser: string = req.headers.authorization.split(" ")[1];
    const user = await User.findOne({
      tokenUser: tokenUser,
      deleted: false,
    }).select("-password");
    if (!user) {
      res.json({
        code: "400",
        message: "TokenUser không hợp lệ!",
      });
      return;
    }
    res.locals.user = user;
    next();
  } else {
    res.json({
      code: "400",
      message: "Vui lòng gửi kèm tokenUser",
    });
  }
};
