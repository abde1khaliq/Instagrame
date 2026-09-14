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
	Username string `json:"username" binding:"required"`
	FullName string `json:"full_name" binding:"required"`
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required,min=8"`
}

type loginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

type updateUserRequest struct {
	Username *string `json:"username"`
	FullName *string `json:"full_name"`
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

		profile, err := queries.CreateProfile(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "an error has occured while creating a profile."})
			return
		}

		user, err := queries.CreateUser(c.Request.Context(), sqlc.CreateUserParams{
			Username:     form.Username,
			ProfileID:    profile.ID,
			FullName:     form.FullName,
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

func EditMyUser(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		userIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "user context missing"})
			return
		}
		userID := userIDVal.(int32)

		var req updateUserRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		var usernameParam, fullNameParam pgtype.Text
		if req.Username != nil {
			usernameParam = pgtype.Text{String: *req.Username, Valid: true}
		}
		if req.FullName != nil {
			fullNameParam = pgtype.Text{String: *req.FullName, Valid: true}
		}

		user, err := queries.UpdateUser(c.Request.Context(), sqlc.UpdateUserParams{
			ID:       userID,
			Username: usernameParam,
			FullName: fullNameParam,
		})
		if err != nil {
			var pgErr *pgconn.PgError
			if errors.As(err, &pgErr) && pgErr.Code == "23505" {
				c.JSON(http.StatusConflict, gin.H{"error": "username or email already taken"})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update user"})
			return
		}

		user.PasswordHash = ""
		c.JSON(http.StatusOK, user)
	}
}

func GetMyUser(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		userIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "user context missing"})
			return
		}
		userID := userIDVal.(int32)

		user, err := queries.GetUserById(c.Request.Context(), userID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "user doesnt exist"})
		}

		user.PasswordHash = ""

		c.JSON(http.StatusOK, user)
	}
}

func GetAllUsers(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		users, err := queries.GetAllUsers(c.Request.Context())
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch users"})
			return
		}

		for i := range users {
			users[i].PasswordHash = ""
		}

		if users == nil {
			users = []sqlc.User{}
		}

		c.JSON(http.StatusOK, users)
	}
}

