require("dotenv").config();

const CONFIG = {
  DB: {
    DB_HOST: process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/",
    DB_NAME: process.env.DB_NAME || "main-app",
  },
  HOST: {
    web: process.env.CLIENT || "http://localhost:3000",
    android: process.env.CREATION_PORTAL_URL || "http://localhost:3000",
  },
  APIS: {
    auth: "/api/v1/auth",
    profile: "/api/v1/profile",
    parent: "/api/v1/parent",
  },
  KEYS: {
    CLOUDINARY: {
      CLOUD_NAME: process.env.CLOUD_NAME || "",
      API_KEY: process.env.CLOUDINARY_API_KEY || "",
      API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
    },
    NODEMAILER: {
      MAIL_HOST: process.env.MAIL_HOST || "smtp.gmail.com",
      MAIL_USER: process.env.MAIL_USER || "",
      HOST_PASS: process.env.MAIL_PASS || "",
    },
  },
  JWT: {
    TOKEN: process.env.JWT_SECRET || "jwt-secret",
  },
  ACCOUNT_TYPE: {
    PARENT: "Parent",
    CHILD: "Child",
  },
  STORE_TYPE: {
    STORE: "Store",
    DISTRIBUTION_CENTER: "Distribution Center",
  },
};

module.exports = {
  CONFIG,
};
