package mentor

import (
	"context"
	"fmt"
	"strings"
)

// === Interfaces ===
type LLM interface {
	Generate(ctx context.Context, prompt string) (string, error)
}

type VectorStore interface {
	Search(ctx context.Context, query string) ([]string, error)
}

// === Service ===
type Service struct {
	llm    LLM
	vector VectorStore
}

func NewService(llm LLM, vs VectorStore) *Service {
	return &Service{llm: llm, vector: vs}
}

func (s *Service) AskMentor(ctx context.Context, query string) (string, error) {
	// 1. Retrieve Context (RAG)
	docs, err := s.vector.Search(ctx, query)
	if err != nil {
		return "", fmt.Errorf("failed to retrieve context: %w", err)
	}

	contextBlock := strings.Join(docs, "\n---\n")

	// 2. Construct Prompt
	prompt := fmt.Sprintf(`
You are an AI Mentor for a Learning Platform.
Use the following context to answer the student's question.
If the answer is not in the context, use your general knowledge but mention that it's outside the course material.

Context:
%s

Student Question:
%s
`, contextBlock, query)

	// 3. Call LLM
	response, err := s.llm.Generate(ctx, prompt)
	if err != nil {
		return "", fmt.Errorf("LLM error: %w", err)
	}

	return response, nil
}

// === Mock Implementation ===
type MockLLM struct{}

func (m *MockLLM) Generate(ctx context.Context, prompt string) (string, error) {
	// Simulate thinking
	return "Based on your course material about Concurrency, channels are typed conduits...", nil
}

type MockVectorStore struct{}

func (m *MockVectorStore) Search(ctx context.Context, query string) ([]string, error) {
	return []string{
		"Module 3: Goroutines and Channels basics.",
		"Module 4: Advanced Patterns with Select statement.",
	}, nil
}
