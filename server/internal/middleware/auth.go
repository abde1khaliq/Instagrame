package middleware

import (
	"net/http"

	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/gin-gonic/gin"
)

func RequireAuthentication(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, err := c.Cookie("session_token")
		if err != nil || token == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "not authenticated"})
		}

		session, err := queries.GetSessionByToken(c.Request.Context(), token)
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "invalid or expired session"})
			return
		}

		c.Set("user_id", session.UserID)
		c.Next()
	}
}
