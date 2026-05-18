export const APP = {
          NAME: "Eventsphere",
          PORT:3000
}; 

export const API = {
         BASE : "/api",
         USERS: "/users"
};

export const ROUTES = {
     HOME:"/",
     FORM:"/form",
     USER:"/user",
     SUCCESS:"/success",
};

export const MESSAGES = {
    USER_CREATED: "User created successfully",
    USER_UPDATED: "User updated successfully",
    USER_DELETED: "User deleted successfully",
    INVALID_ROUTE: "Invalid route",
    SERVER_ERROR: "Internal server error"
};

export const METHODS = {
     GET:"GET",
     POST:"POST",
     PATCH:"PATCH",
     PUT:"PUT",
     DELETE:"DELETE"
};

export const STATUS = {
     SUCCESS:200,
     CREATED:201,
     BAD_REQUEST:400,
     NOT_FOUND:404,
     SERVER_ERROR:500
};

export const HEADERS = {
    JSON : {
        "Content-Type":"application/json"
    }
};  

export const successResponse =(
    res,
    data=null,
    message="success",
    status= STATUS.SUCCESS
)=>{
    return res.status(status).json({
        ok:true,
        message,
        data
    });
};

export const errorResponse = (
    res,
    message = MESSAGES.SERVER_ERROR,
    status = STATUS.SERVER_ERROR
) => {
    return res.status(status).json({
        ok: false,
        message
    });
};