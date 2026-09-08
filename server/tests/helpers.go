package tests

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"

	"github.com/abde1khaliq/Instagrame/internal/db"
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
)

func SetupTest(t *testing.T) (*gin.Engine, *sqlc.Queries, *pgxpool.Pool, context.Context) {
	gin.SetMode(gin.TestMode)
	router := gin.Default()
	ctx := context.Background()

	pool, err := db.NewPool(ctx, os.Getenv("TEST_DATABASE_URL"))
	if err != nil {
		t.Fatalf("database connection failed: %v", err)
	}

	q := sqlc.New(pool)

	t.Cleanup(func() {
		if _, err := pool.Exec(ctx, "DELETE FROM users WHERE username = $1", "ahmed"); err != nil {
			t.Logf("cleanup failed: %v", err)
		}
		pool.Close()
	})

	return router, q, pool, ctx
}

func MakeRequest(t *testing.T, router *gin.Engine, method, route, body string) int {
	w := httptest.NewRecorder()
	request, err := http.NewRequest(method, route, strings.NewReader(body))
	if err != nil {
		t.Fatalf("failed to create request: %v", err)
	}
	request.Header.Set("Content-Type", "application/json")
	router.ServeHTTP(w, request)

	return w.Code
}
