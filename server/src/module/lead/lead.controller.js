import Joi from 'joi';
import Lead from './lead.model.js';
import { badRequestResponse, notFoundResponse, serverErrorResponse } from '../../common/apiErrors.js';
import { createdResponse, listResponse, successResponse } from '../../common/apiResponces.js';

export const createLead = async (req, res) => {
    try {
        const schema = Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            budgetRange: Joi.string().required(),
            message: Joi.string().required()
        });

        const { error } = schema.validate(req.body);
        if (error) {
            return badRequestResponse(res, error.details[0].message);
        }

        const newLead = await Lead.create(req.body);
        return createdResponse(res, newLead, 'Lead created successfully');
    } catch (error) {
        return serverErrorResponse(res, 'Server error creating lead');
    }
};

export const getLeads = async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const leads = await Lead.find(query).sort({ createdAt: -1 });
        return listResponse(res, leads, leads.length, 'Leads fetched successfully');
    } catch (error) {
        return serverErrorResponse(res, 'Server error fetching leads');
    }
};

export const updateLeadStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['New', 'Contacted', 'Closed'];
        if (!validStatuses.includes(status)) {
            return badRequestResponse(res, 'Invalid status value');
        }

        const updatedLead = await Lead.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedLead) {
            return notFoundResponse(res, 'Lead not found');
        }

        return successResponse(res, updatedLead, 'Lead status updated successfully');
    } catch (error) {
        return serverErrorResponse(res, 'Server error updating status');
    }
};