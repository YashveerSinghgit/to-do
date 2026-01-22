import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
    title: {
        required: true,
        type: String,
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Pending', 'In-Progress', 'Completed'],
        default: 'Pending',
    },
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    }
}, { timestamps: true });

const Task = mongoose.model('Task', TaskSchema);

export default Task;