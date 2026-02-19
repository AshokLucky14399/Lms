package main

import (
	"context"
	"github.com/gin-gonic/gin"
	"github.com/user/lms-platform/internal/mentor"
	"log"
	"net/http"
)

func main() {
	// Initialize Dependencies
	llm := &mentor.MockLLM{}
	vectorStore := &mentor.MockVectorStore{}
	svc := mentor.NewService(llm, vectorStore)

	r := gin.Default()

	r.POST("/api/v1/mentor/ask", func(c *gin.Context) {
		var body struct {
			Query string `json:"query"`
		}
		if err := c.BindJSON(&body); err != nil {
			c.JSON(400, gin.H{"error": "Invalid request"})
			return
		}

		answer, err := svc.AskMentor(context.Background(), body.Query)
		if err != nil {
			c.JSON(500, gin.H{"error": err.Error()})
			return
		}

		c.JSON(200, gin.H{"answer": answer})
	})

	log.Println("AI Mentor Service running on :8081")
	r.Run(":8081")
}
