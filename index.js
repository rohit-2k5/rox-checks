const defaultRules = {
    email: {
        regex: /^[^\s@]+@gmail\.com$/, 
        message: "Email must be a valid Gmail address",
    },

    password: {
        regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{6,}$/,
        message: "Password must be at least 6 characters long and include uppercase, lowercase, number, and special character", 
    },

    phone: {
        regex: /^\+?[1-9]\d{9,14}$/,
        message: "Invalid phone number",
    },

    username: {
        regex: /^[a-zA-Z0-9_]{3,20}$/,
        message: "Username must be 3-20 characters long and can only contain letters, numbers, and _",
    },

    url: {
        regex: /^(https?:\/\/)?([\w\d-]+\.)+[\w\d-]+(\/[\w\d-./?%&=]*)?$/,
        message: "Invalid URL"
    },

    date: {
        regex: /^\d{4}-\d{2}-\d{2}$/,
        message: "Date must be in YYYY-MM-DD format"
    },

};


const validatex = {
    
    checkEmail: function(value, options = {}){
        const emailRules = {...defaultRules.email, ...options};
        
        if(!emailRules.regex.test(value)){
            return {success: false, message: emailRules.message};
        }
        
        return {success: true};
    },

    checkPassword: function(value, options = {}){
        const passwordRules = {...defaultRules.password, ...options};

        if(!passwordRules.regex.test(value)){
            return {success: false, message: passwordRules.message};
        }

        return {success: true};
    },

    checkPhone: function(value, options = {}){
        const phoneRules = {...defaultRules.phone, ...options};

        if(!phoneRules.regex.test(value)){
            return {success: false, message: phoneRules.message};
        }

        return {success: true};
    },

    checkUsername: function(value, options = {}){
        const usernameRules = {...defaultRules.username, ...options};

        if(!usernameRules.regex.test(value)){
            return {success: false, message: usernameRules.message};
        }

        return {success: true};
    },

    checkURL: function(value, options = {}){
        const urlRules = { ...defaultRules.url, ...options };

        if (!urlRules.regex.test(value)) {
            return { success: false, message: urlRules.message };
        }

        return { success: true };
    },

    checkDate: function(value, options = {}){
        const dateRules = { ...defaultRules.date, ...options };

        if (!dateRules.regex.test(value)) {
            return { success: false, message: dateRules.message };
        }

        return { success: true };
    },

    checkRequired: function(value, message = "This field is required") {
        if (value === undefined || value === null || value === "") {
            return { success: false, message };
        }

        return { success: true };
    },

};

export default validatex;