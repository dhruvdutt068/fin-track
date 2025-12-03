package main

import (
    "fintrack-backend/config"
    "fintrack-backend/routes"
    "github.com/gin-gonic/gin"
)

func main() {
    // Connect to DB
    config.ConnectDB()
    
    // Initialize Schema
    config.CreateSchema()

    // Initialize router
    r := gin.Default()

    // Load routes
    routes.SetupRoutes(r)

    // Run server
    r.Run(":8080")
}
