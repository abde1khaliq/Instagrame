package api

import (
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/services"
	"github.com/gin-gonic/gin"
)

func UserRoutes(r *gin.RouterGroup, queries *sqlc.Queries) {
	users := r.Group("/users")
	{
		users.POST("", services.RegisterUser(queries))
	}
}
