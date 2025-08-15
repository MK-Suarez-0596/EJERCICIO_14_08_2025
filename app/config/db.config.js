module.exports ={
    HOST: "ep-blue-field-afd8miml-pooler.c-2.us-west-2.aws.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_bVY8KdwMH3iv",
    DB: "neondb",
    dialect: "postgres",
        ssl:{
            require: true,
            rejectUnauthorized: false
        },
        pool :{
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 1000
        }
    };