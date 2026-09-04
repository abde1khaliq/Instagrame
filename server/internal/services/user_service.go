package services

import (
	"crypto/rand"
	"encoding/base64"
	"errors"
	"net/http"
	"time"

	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgtype"
	"golang.org/x/crypto/bcrypt"
)

type registerRequest struct {
	Username  string `json:"username" binding:"required"`
	FirstName string `json:"first_name" binding:"required"`
	LastName  string `json:"last_name" binding:"required"`
	Email     string `json:"email" binding:"required,email"`
	Password  string `json:"password" binding:"required,min=8"`
}

type loginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

func RegisterUser(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		var form registerRequest
		if err := c.ShouldBindJSON(&form); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		hash, err := bcrypt.GenerateFromPassword([]byte(form.Password), bcrypt.DefaultCost)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to hash password"})
			return
		}

		user, err := queries.CreateUser(c.Request.Context(), sqlc.CreateUserParams{
			Username:     form.Username,
			FirstName:    form.FirstName,
			LastName:     form.LastName,
			Email:        form.Email,
			PasswordHash: string(hash),
		})
		if err != nil {
			var pgErr *pgconn.PgError
			if errors.As(err, &pgErr) && pgErr.Code == "23505" {
				c.JSON(http.StatusConflict, gin.H{"error": "User already exists"})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user"})
			return
		}

		user.PasswordHash = ""
		c.JSON(http.StatusCreated, user)
	}
}

func LoginUser(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		var form loginRequest
		if err := c.ShouldBindJSON(&form); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		user, err := queries.GetUserByEmail(c.Request.Context(), form.Email)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
			return
		}

		if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(form.Password)); err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
			return
		}

		b := make([]byte, 32)
		_, err = rand.Read(b)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate session token"})
			return
		}
		token := base64.URLEncoding.EncodeToString(b)

		expiresAt := pgtype.Timestamptz{
			Time:  time.Now().Add(10 * 24 * time.Hour),
			Valid: true,
		}

		_, err = queries.CreateSession(c.Request.Context(), sqlc.CreateSessionParams{
			UserID:    user.ID,
			Token:     token,
			ExpiresAt: expiresAt,
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create session"})
			return
		}

		c.SetCookie("session_token", token, 10*24*60*60, "/", "", false, true)

		user.PasswordHash = ""
		c.JSON(http.StatusOK, gin.H{"user": user})
	}
}
