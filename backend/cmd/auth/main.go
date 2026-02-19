package main

import (
	"github.com/gin-gonic/gin"
	"github.com/user/lms-platform/internal/auth"
	"github.com/user/lms-platform/pkg/database"
	"log"
	"net/http"
	"os"
)

func main() {
	// Initialize Database (Mock DSN for example)
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "host=localhost user=postgres password=secret dbname=lms_auth port=5432 sslmode=disable"
	}

	db, err := database.NewPostgresDB(dsn)
	if err != nil {
		log.Printf("Warning: Database connection failed (expected in demo environment): %v", err)
		// Proceeding without DB for demo purposes, or panic in production
	}

	// Initialize Layers
	repo := auth.NewRepository(db)
	svc := auth.NewService(repo)
	handler := auth.NewHandler(svc)

	// Router Setup
	r := gin.Default()
	
	api := r.Group("/api/v1")
	{
		authGroup := api.Group("/auth")
		{
			authGroup.POST("/register", handler.Register)
			authGroup.POST("/login", handler.Login)
		}
	}

	log.Println("Auth Service running on :8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatal(err)
	}
}
