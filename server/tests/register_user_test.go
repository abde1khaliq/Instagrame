package tests

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/stretchr/testify/require"

	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/services"
)

func TestRegisterUserWithValidData(t *testing.T) {
	gin.SetMode(gin.TestMode)
	connStr := os.Getenv("TEST_DATABASE_URL")
	if connStr == "" {
		t.Skip("TEST_DATABASE_URL not set, skipping integration test")
	}

	ctx := context.Background()
	pool, err := pgxpool.New(ctx, connStr)
	require.NoError(t, err, "failed to connect to test database")

	t.Cleanup(func() {
		pool.Exec(ctx, "DELETE FROM users WHERE username = $1", "testuser1")
		pool.Close()
	})

	queries := sqlc.New(pool)

	router := gin.New()
	router.POST("/user/register", services.RegisterUser(queries))

	body := `{"username":"testuser1","full_name":"Test User","email":"testuser1@example.com","password":"password123","birthday":"1995-03-15"}`
	req := httptest.NewRequest(http.MethodPost, "/user/register", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusCreated, w.Code, "response body: %s", w.Body.String())
}

func TestRegisterUserWithExistingUsername(t *testing.T) {
	gin.SetMode(gin.TestMode)
	connStr := os.Getenv("TEST_DATABASE_URL")
	if connStr == "" {
		t.Skip("TEST_DATABASE_URL not set, skipping integration test")
	}

	ctx := context.Background()
	pool, err := pgxpool.New(ctx, connStr)
	require.NoError(t, err, "failed to connect to test database")

	t.Cleanup(func() {
		pool.Exec(ctx, "DELETE FROM users WHERE username = $1", "testuser1")
		pool.Close()
	})

	_, err = pool.Exec(ctx, `
		INSERT INTO users (username, full_name, email, password_hash, birthday)
		VALUES ($1, $2, $3, $4, $5)`,
		"testuser1", "Test User", "testuser1@example.com", "password123", "1995-03-15")
	require.NoError(t, err, "failed to seed existing user")

	queries := sqlc.New(pool)

	router := gin.New()
	router.POST("/user/register", services.RegisterUser(queries))

	body := `{"username":"testuser1","full_name":"Test User","email":"testuser1@example.com","password":"password123","birthday":"1995-03-15"}`
	req := httptest.NewRequest(http.MethodPost, "/user/register", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusConflict, w.Code, "response body: %s", w.Body.String())
}

func TestRegisterUserWithExistingEmail(t *testing.T) {
	gin.SetMode(gin.TestMode)
	connStr := os.Getenv("TEST_DATABASE_URL")
	if connStr == "" {
		t.Skip("TEST_DATABASE_URL not set, skipping integration test")
	}

	ctx := context.Background()
	pool, err := pgxpool.New(ctx, connStr)
	require.NoError(t, err, "failed to connect to test database")

	t.Cleanup(func() {
		pool.Exec(ctx, "DELETE FROM users WHERE username = $1", "testuser1")
		pool.Close()
	})

	_, err = pool.Exec(ctx, `
		INSERT INTO users (username, full_name, email, password_hash, birthday)
		VALUES ($1, $2, $3, $4, $5)`,
		"testuser1", "Test User", "testuser1@example.com", "password123", "1995-03-15")
	require.NoError(t, err, "failed to seed existing user")

	queries := sqlc.New(pool)

	router := gin.New()
	router.POST("/user/register", services.RegisterUser(queries))

	body := `{"username":"testuser1","full_name":"Test User","email":"testuser1@example.com","password":"password123","birthday":"1995-03-15"}`
	req := httptest.NewRequest(http.MethodPost, "/user/register", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusConflict, w.Code, "response body: %s", w.Body.String())
}

func TestRegisterUserWithInvalidData(t *testing.T) {
	gin.SetMode(gin.TestMode)
	connStr := os.Getenv("TEST_DATABASE_URL")
	if connStr == "" {
		t.Skip("TEST_DATABASE_URL not set, skipping integration test")
	}

	ctx := context.Background()
	pool, err := pgxpool.New(ctx, connStr)
	require.NoError(t, err, "failed to connect to test database")

	t.Cleanup(func() {
		pool.Close()
	})

	queries := sqlc.New(pool)

	router := gin.New()
	router.POST("/user/register", services.RegisterUser(queries))

	body := `{"username":"testuser1","full_name":"Test User","email":"testuser.com","password":"password123","birthday":"1995-03-15"}`
	req := httptest.NewRequest(http.MethodPost, "/user/register", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusBadRequest, w.Code, "response body: %s", w.Body.String())
}
