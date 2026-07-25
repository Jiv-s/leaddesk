import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'Name is required'],
        trim: true
    },
    email: { 
        type: String, 
        required: [true, 'Email is required'],
        match: [/.+\@.+\..+/, 'Please provide a valid email address'],
        trim: true,
        lowercase: true
    },
    budgetRange: { 
        type: String, 
        required: [true, 'Budget range is required']
    },
    message: { 
        type: String, 
        required: [true, 'Message is required']
    },
    status: {
        type: String,
        enum: ['New', 'Contacted', 'Closed'],
        default: 'New'
    }
}, { timestamps: true });

const Lead = mongoose.model('Lead', leadSchema);
export default Lead;