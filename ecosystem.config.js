module.exports = {
  apps: [
    {
      name: "passioninvesco", // Name of the application
      script: "npm", // Using npm to run the app
      args: "start", // Start command for the app
      cwd: "/rvdata/passioninvesco", // The project directory (path to your Next.js app)
      env: {
        NODE_ENV: "production", // Default environment variables
        PORT: 3127,
      },
      env_file: "/rvdata/env-files/passioninvesco.env", // Path to the custom .env file
    },
  ],
};
