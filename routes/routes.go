package routes

import (
	"fintrack-backend/controllers"
	"fintrack-backend/middleware"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	// Configure CORS
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	r.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{"message": "Welcome to FinTrack API "})
	})

	// Auth routes
	r.POST("/register", controllers.Register)
	r.POST("/login", controllers.Login)

	// Protected routes
	authorized := r.Group("/")
	authorized.Use(middleware.AuthMiddleware())
	{
		authorized.GET("/user", controllers.GetUserProfile)
		authorized.GET("/portfolio", controllers.GetPortfolio)

		// Asset routes
		authorized.GET("/assets", controllers.GetAssets)
		authorized.POST("/assets", controllers.CreateAsset)
		authorized.PUT("/assets/:id", controllers.UpdateAsset)
		authorized.DELETE("/assets/:id", controllers.DeleteAsset)
	}
}
