package api

import (
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/middleware"
	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/gin-gonic/gin"
)

func UserRoutes(r *gin.RouterGroup, queries *sqlc.Queries) {
	users := r.Group("/users")
	{
		users.POST("/register", services.RegisterUser(queries))
		users.POST("/login", services.LoginUser(queries))
	}

	authorized := r.Group("/users")
	authorized.Use(middleware.RequireAuthentication(queries))
	{
		authorized.GET("", services.GetAllUsers(queries))
		authorized.PATCH("/me", services.EditMyUser(queries))
		authorized.GET("/me", services.GetMyUser(queries))
	}
}
