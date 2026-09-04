package tests

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"

	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/stretchr/testify/require"
	"golang.org/x/crypto/bcrypt"
)

func TestUserLoginWithValidCredentials(t *testing.T) {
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

	hash, err := bcrypt.GenerateFromPassword([]byte("112233"), bcrypt.DefaultCost)
	require.NoError(t, err, "failed to hash test password")

	_, err = pool.Exec(ctx, `INSERT INTO users (username, first_name, last_name, email, password_hash)
    VALUES ($1, $2, $3, $4, $5)`, "testuser1", "TestFirstName", "TestLastName", "testuser1@example.com", string(hash))
	require.NoError(t, err, "failed to insert test user")

	queries := sqlc.New(pool)

	router := gin.Default()
	router.POST("/user/login", services.LoginUser(queries))

	body := `{"email":"testuser1@example.com","password":"112233"}`
	req := httptest.NewRequest(http.MethodPost, "/user/login", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusOK, w.Code, "response body: %s", w.Body.String())
}

func TestUserLoginWithInvalidCredentials(t *testing.T) {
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

	hash, err := bcrypt.GenerateFromPassword([]byte("112233"), bcrypt.DefaultCost)
	require.NoError(t, err, "failed to hash test password")

	_, err = pool.Exec(ctx, `INSERT INTO users (username, first_name, last_name, email, password_hash)
    VALUES ($1, $2, $3, $4, $5)`, "testuser1", "TestFirstName", "TestLastName", "testuser1@example.com", string(hash))
	require.NoError(t, err, "failed to insert test user")

	queries := sqlc.New(pool)

	router := gin.Default()
	router.POST("/user/login", services.LoginUser(queries))

	body := `{"email":"2222@example.com","password":"112233"}`
	req := httptest.NewRequest(http.MethodPost, "/user/login", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	router.ServeHTTP(w, req)

	require.Equal(t, http.StatusUnauthorized, w.Code, "response body: %s", w.Body.String())
}
