package tests

import (
	"net/http"
	"testing"

	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/go-playground/assert/v2"
	"golang.org/x/crypto/bcrypt"
)

func TestUserLoginWithValidData(t *testing.T) {
	router, q, pool, ctx := SetupTest(t)
	router.POST("/api/users/login", services.LoginUser(q))

	var profileID int
	err := pool.QueryRow(ctx,
		`INSERT INTO profiles (bio) VALUES ($1) RETURNING id`,
		"seed profile").Scan(&profileID)
	if err != nil {
		t.Fatalf("failed to seed profile: %v", err)
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte("12345678"), bcrypt.DefaultCost)
	if err != nil {
		t.Fatalf("failed to hash password: %v", err)
	}

	_, err = pool.Exec(ctx,
		`INSERT INTO users (username, email, full_name, password_hash, profile_id) VALUES ($1,$2,$3,$4,$5)`,
		"ahmed", "ahmed123@gmail.com", "Ahmed Mohamed", string(hashedPassword), profileID)
	if err != nil {
		t.Fatalf("failed to seed existing user: %v", err)
	}

	body := `{"email":"ahmed123@gmail.com", "password":"12345678"}`
	statusCode := MakeRequest(t, router, "POST", "/api/users/login", body)

	assert.Equal(t, http.StatusOK, statusCode)
}

func TestUserLoginWithInvalidData(t *testing.T) {
	router, q, pool, ctx := SetupTest(t)
	router.POST("/api/users/login", services.LoginUser(q))

	var profileID int
	err := pool.QueryRow(ctx,
		`INSERT INTO profiles (bio) VALUES ($1) RETURNING id`,
		"seed profile").Scan(&profileID)
	if err != nil {
		t.Fatalf("failed to seed profile: %v", err)
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte("12345678"), bcrypt.DefaultCost)
	if err != nil {
		t.Fatalf("failed to hash password: %v", err)
	}

	_, err = pool.Exec(ctx,
		`INSERT INTO users (username, email, full_name, password_hash, profile_id) VALUES ($1,$2,$3,$4,$5)`,
		"ahmed", "ahmed123@gmail.com", "Ahmed Mohamed", string(hashedPassword), profileID)
	if err != nil {
		t.Fatalf("failed to seed existing user: %v", err)
	}

	body := `{"email":"ahmed123@gmail.com", "password":"123456"}`
	statusCode := MakeRequest(t, router, "POST", "/api/users/login", body)

	assert.Equal(t, http.StatusUnauthorized, statusCode)
}
