export const isEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isEmpty = (value) =>
    !value || value.trim() === "";

export const validateUser = ({ name, email }) => {
    const errors = {};

    if (isEmpty(name)) errors.name = "Name required";
    if (!isEmail(email)) errors.email = "Invalid email";

    return errors;
};