package tests

import (
	"net/http"
	"testing"

	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/go-playground/assert/v2"
)

func TestUserRegisterWithValidData(t *testing.T) {
	router, q, _, _ := SetupTest(t)
	router.POST("/api/users/register", services.RegisterUser(q))

	body := `{"username": "ahmed", "email": "ahmed123@gmail.com", "full_name": "Ahmed Mohamed", "password": "12345678"}`
	StatusCode := MakeRequest(t, router, "POST", "/api/users/register", body)

	assert.Equal(t, http.StatusCreated, StatusCode)
}

func TestUserRegisterWithInvalidData(t *testing.T) {
	router, q, _, _ := SetupTest(t)
	router.POST("/api/users/register", services.RegisterUser(q))

	body := `{"username": "", "email": "", "full_name": "", "password": ""}`
	StatusCode := MakeRequest(t, router, "POST", "/api/users/register", body)

	assert.Equal(t, http.StatusBadRequest, StatusCode)
}

func TestUserRegisterWithExistingEmail(t *testing.T) {
	router, q, pool, ctx := SetupTest(t)
	router.POST("/api/users/register", services.RegisterUser(q))

	_, err := pool.Exec(ctx,
		`INSERT INTO users (username, email, full_name, password_hash, profile_id) VALUES ($1,$2,$3,$4, 1)`,
		"ahmed", "ahmed123@gmail.com", "Ahmed Mohamed", "12345678")
	if err != nil {
		t.Fatalf("failed to seed existing user: %v", err)
	}

	body := `{"username": "ahmed2", "email": "ahmed123@gmail.com", "full_name": "Ahmed Youssef", "password": "12345678"}`
	StatusCode := MakeRequest(t, router, "POST", "/api/users/register", body)

	assert.Equal(t, http.StatusConflict, StatusCode)
}
