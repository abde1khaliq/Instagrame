package tests

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/abde1khaliq/Instagrame/internal/router"
	"github.com/go-playground/assert/v2"
)

func TestPingRoute(t *testing.T) {
	router := router.Setup(nil)

	w := httptest.NewRecorder()
	req, _ := http.NewRequest("GET", "/health", nil)
	router.ServeHTTP(w, req)

	assert.Equal(t, 200, w.Code)
	assert.Equal(t, `{"status":"ok"}`, w.Body.String())
}
