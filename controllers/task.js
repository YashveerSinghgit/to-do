import Task from '../models/Task.js';
import ErrorHandler from '../utils/error.js';
import { asyncHandler } from '../utils/async.js';


const getSortBy = (sort) => {
    if (sort) {
        const sortBy = sort.split(',');
        const obj = {};
        sortBy.forEach(item => {
            const [field, order] = item.split(':');
            obj[field] = order === 'desc' ? -1 : 1;
        });
        return obj;
    }
    return { createdAt: -1 };
}

/**
 * 
 * @description Get all tasks
 * @route GET /api/v1/tasks
 * @access Public
 */

export const getAllTasks = asyncHandler(async (req, res, next) => {
        const userId = req.userId;
        let tasks = Task.find({userId});
        const { sort } = req.query || {};
        const sortBy = getSortBy(sort);
        const page = parseInt(req.query.page, 10) || 1;   // denotes pageNumber
        const limit = parseInt(req.query.limit, 10) || 10; // denotes per page size
        const startIndex = (page - 1) * limit + 1;
        const endIndex = page * limit;
        tasks = tasks.skip(startIndex - 1).limit(limit);
        const total = await Task.countDocuments();
        const pagination = {};
        if (startIndex > 0) {
            pagination.prev = {
                page: page,
                limit
            }
        }
        if (endIndex < total) {
            pagination.next = {
                page: page + 1,
                limit
            }
        }
        tasks = tasks.sort(sortBy);
        tasks = await tasks;
        res.status(200).json({
            success: true,
            data: tasks,
            pagination
        });
});

/**
 * @description Get a task by id
 * @route GET /api/v1/tasks/:id
 * @access Public
 */

export const getTaskById = asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.id);
    console.log("task.userId : ", task.userId);
    console.log("req.userId : ", req.userId);
    if(task.userId.toString() !== req.userId.toString()) {
        return next(new ErrorHandler('You are not authorized to access this task', 403));
    }
    if (!task) {
        console.log('Task not found : ', new ErrorHandler('Task not found', 404));
       return next(new ErrorHandler('Task not found', 404));
    }
    res.status(200).json({
        success: true,
        data: task || {},
    });
});

/**
 * @description Create a task
 * @route POST /api/v1/tasks
 * @access Public
 */

export const createTask = asyncHandler(async (req, res, next) => {
        req.body.userId = req.userId;
        const task = await Task.create(req.body);
        res.status(201).json({
            success: true,
            data: task,
        });
});

/**
 * @description Update a task
 * @route PUT /api/v1/tasks/:id
 * @access Public
 */
export const updateTask = asyncHandler(async (req, res, next) => {
    if(task.userId.toString() !== req.userId.toString()) {
        return next(new ErrorHandler('You are not authorized to update this task', 403));
    }
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.status(200).json({
            success: true,
            data: task,
    });
});

/**
 * @description Delete a task
 * @route DELETE /api/v1/tasks/:id
 * @access Public
 */

export const deleteTask = asyncHandler(async (req, res, next) => {
        const task = await Task.findByIdAndDelete(req.params.id);
        if(task.userId.toString() !== req.userId.toString()) {
            return next(new ErrorHandler('You are not authorized to access this task', 403));
        }
        res.status(200).json({
            success: true,
            data: "Deleted successfully",
    });
});