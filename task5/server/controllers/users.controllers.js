import users from "../data/users.db.js";

import {
    successResponse,
    errorResponse,
    STATUS,
    MESSAGES
} from "../config/constants.js";

const recovery = [];
export const getUsers = (req, res) => {
    return successResponse(res, users);
};

export const createUsers = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return errorResponse(
            res,
            "name and email required",
            STATUS.BAD_REQUEST
        );
    }

    const exists = users.find(u => u.email === email);

    if (exists) {
        return errorResponse(
            res,
            "User already exists",
            STATUS.BAD_REQUEST
        );
    }

    const user = {
        id: Date.now(),
        name,
        email,
        status: "ACTIVE",
        createdAt: new Date().toISOString()
    };

    users.push(user);

    recovery.push({
        action: "CREATE",
        data: user,
        time: Date.now()
    });

    return successResponse(res, user, MESSAGES.USER_CREATED);
};
export const createUser = (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return errorResponse(
            res,
            "User Not found",
            STATUS.NOT_FOUND
        );
    }

    recovery.push({
        action: "UPDATE_BACKUP",
        data: { ...user },
        time: Date.now()
    });

    Object.assign(user, req.body, {
        updatedAt: new Date().toISOString()
    });

    return successResponse(
        res,
        user,
        MESSAGES.USER_UPDATED
    );
};

export const deleteUser = (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);

    if (index === -1) {
        return errorResponse(
            res,
            "User not found",
            STATUS.NOT_FOUND
        );
    }

    recovery.push({
        action: "DELETE_BACKUP",
        data: users[index],
        time: Date.now()
    });

    users.splice(index, 1);

    return successResponse(res, "User deleted");
};

export const recoverylogs = (req, res) => {
    return successResponse(res, recovery);
};