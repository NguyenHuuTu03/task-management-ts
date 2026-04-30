import Task from "../../../models/tasks.model";
import { Router, Request, Response } from "express";
import paginationHelper from "../../../helpers/pagination";
import searchHelper from "../../../helpers/search";

// [GET] /api/v1/tasks/
export const index = async (req: Request, res: Response) => {
  // Bộ lọc trạng thái
  interface Find {
    deleted: boolean;
    status?: string;
    title?: RegExp;
  }
  const find: Find = {
    deleted: false,
  };
  if (req.query.status) {
    find.status = req.query.status.toString();
  }
  // Bộ lọc trạng thái

  // Pagination
  const objectPagination = {
    currentPage: 1,
    limitItem: 2,
  };
  const countRecords = await Task.countDocuments();
  const pagination = paginationHelper(
    objectPagination,
    req.query,
    countRecords,
  );
  // End Pagination

  // Search
  const objectSearch = searchHelper(req.query);
  if (req.query.keyword) {
    find.title = objectSearch.regex;
  }
  // End Search

  // Sort
  const sort: Record<string, "asc" | "desc"> = {};
  if (
    req.query.sortKey &&
    (req.query.sortValue == "asc" || req.query.sortValue == "desc")
  ) {
    const sortKey = req.query.sortKey.toString();
    sort[sortKey] = req.query.sortValue;
  }
  // Sort
  const tasks = await Task.find(find)
    .sort(sort)
    .limit(pagination.limitItem)
    .skip(pagination.skipItem || 0);
  res.json({
    code: 200,
    message: "Thành công!",
    tasks: tasks,
  });
};

// [GET] /api/v1/tasks/detail/:id
export const detail = async (req: Request, res: Response) => {
  const id = req.params.id;
  const task = await Task.findOne({
    _id: id,
    deleted: false,
  });
  res.json({
    code: 200,
    message: "Thành công!",
    task: task,
  });
};

// [PATCH] /api/v1/tasks/change-status/:id
export const changeStatus = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id.toString();
    await Task.updateOne(
      {
        _id: id,
      },
      {
        status: req.body.status,
      },
    );
    res.json({
      code: 200,
      message: "Cập nhật thành công!",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Cập nhật thất bại!",
    });
  }
};

// [PATCH] /api/v1/tasks/change-multi
export const changeMulti = async (req: Request, res: Response) => {
  try {
    const ids = req.body.ids;
    const key: string = req.body.key;
    const value: string = req.body.value;
    switch (key) {
      case "status":
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            status: value,
          },
        );
        res.json({
          code: 200,
          message: "Cập nhật thành công!",
        });
        break;
      case "delete":
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            deleted: value,
            deletedAt: Date.now(),
          },
        );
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
  } catch (error) {
    res.json({
      code: 400,
      message: "Cập nhật thất bại!",
    });
  }
};

// [POST] /api/v1/tasks/create
export const create = async (req: Request, res: Response) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.json({
      code: 200,
      message: "Tạo mới thành công!",
      data: task,
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Tạo mới thất bại!",
    });
  }
};

// [PATCH] /api/v1/tasks/edit/:id
export const edit = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    await Task.updateOne(
      {
        _id: id,
      },
      req.body,
    );
    res.json({
      code: 200,
      message: "Cập nhật thành công!",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Cập nhật thất bại!",
    });
  }
};

// [DELETE] /api/v1/tasks/delete/:id
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    await Task.updateOne(
      {
        _id: id,
      },
      {
        deleted: true,
      },
    );
    res.json({
      code: 200,
      message: "Xoá thành công!",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Xoá thất bại!",
    });
  }
};
