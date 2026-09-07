package api

import (
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/middleware"
	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/gin-gonic/gin"
)

func ProfileRoutes(r *gin.RouterGroup, queries *sqlc.Queries) {
	profile := r.Group("/profiles")
	profile.Use(middleware.RequireAuthentication(queries))
	{
		profile.GET("/me", services.GetMyProfile(queries))
		profile.PATCH("/me", services.UpdateMyProfile(queries))
	}
}
