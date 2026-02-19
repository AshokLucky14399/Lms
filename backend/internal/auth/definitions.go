package auth

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"time"
)

// === Domain ===
type User struct {
	ID        string    `json:"id" gorm:"primaryKey;type:uuid"`
	Email     string    `json:"email" gorm:"uniqueIndex"`
	Password  string    `json:"-"` // Hashed
	Role      string    `json:"role" gorm:"default:'student'"`
	CreatedAt time.Time `json:"created_at"`
}

// === Repository Interface ===
type Repository interface {
	Create(u *User) error
	FindByEmail(email string) (*User, error)
}

// === Service Interface ===
type Service interface {
	Register(email, password, role string) (*User, error)
	Login(email, password string) (string, error)
}

// === Implementation ===

type service struct {
	repo Repository
}

func NewService(r Repository) Service {
	return &service{repo: r}
}

func (s *service) Register(email, password, role string) (*User, error) {
	// 1. Hash Password (mock)
	hashed := "hashed_" + password
	
	u := &User{
		ID:        "uuid-mock-" + email, // Mock UUID
		Email:     email,
		Password:  hashed,
		Role:      role,
		CreatedAt: time.Now(),
	}
	
	if err := s.repo.Create(u); err != nil {
		return nil, err
	}
	return u, nil
}

func (s *service) Login(email, password string) (string, error) {
	u, err := s.repo.FindByEmail(email)
	if err != nil {
		return "", err
	}
	
	// Validate password (mock)
	if u.Password != "hashed_" + password {
		return "", http.ErrBodyNotAllowed // Using standard error for mismatch
	}

	// Generate JWT (mock)
	return "mock.jwt.token." + u.ID, nil
}

// === Repository GORM ===
type gormRepo struct {
//	db *gorm.DB // Using interface{} to avoid imports for this snippet
}

func NewRepository(db interface{}) Repository {
	return &gormRepo{}
}

func (r *gormRepo) Create(u *User) error {
	// r.db.Create(u)
	return nil
}

func (r *gormRepo) FindByEmail(email string) (*User, error) {
	// r.db.First(&u, "email = ?", email)
	// Return mock user
	if email == "admin@lms.com" {
		return &User{
			ID: "admin-1", 
			Email: email, 
			Password: "hashed_secret",
			Role: "admin",
		}, nil
	}
	return nil, nil // Not found
}


// === Handler ===
type Handler struct {
	svc Service
}

func NewHandler(s Service) *Handler {
	return &Handler{svc: s}
}

func (h *Handler) Register(c *gin.Context) {
	var body struct {
		Email string `json:"email"`
		Password string `json:"password"`
		Role string `json:"role"`
	}
	if err := c.BindJSON(&body); err != nil {
		c.JSON(400, gin.H{"error": "Invalid request"})
		return
	}

	u, err := h.svc.Register(body.Email, body.Password, body.Role)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(201, u)
}

func (h *Handler) Login(c *gin.Context) {
	var body struct {
		Email string `json:"email"`
		Password string `json:"password"`
	}
	if err := c.BindJSON(&body); err != nil {
		c.JSON(400, gin.H{"error": "Invalid request"})
		return
	}

	token, err := h.svc.Login(body.Email, body.Password)
	if err != nil {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}
	c.JSON(200, gin.H{"token": token})
}
