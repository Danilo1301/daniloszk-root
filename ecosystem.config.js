module.exports =
{
    apps:
    [
        {
            name: "daniloszk-app",

            cwd: "./apps/daniloszk-app/server",

            script: "./dist/index.js",

            instances: 1,

            exec_mode: "fork",

            autorestart: true,

            watch: false,

            max_memory_restart: "500M",

            env:
            {
                NODE_ENV: "production",
                PORT: 3010
            }
        },

        {
            name: "leite-app",

            cwd: "./apps/leite-app/server",

            script: "./dist/index.js",

            instances: 1,

            exec_mode: "fork",

            autorestart: true,

            watch: false,

            max_memory_restart: "500M",

            env:
            {
                NODE_ENV: "production",
                PORT: 3011
            }
        }
    ]
};