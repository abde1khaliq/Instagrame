package router

import (
	"github.com/gin-gonic/gin"

	"github.com/abde1khaliq/Instagrame/internal/api"
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
)

func Setup(queries *sqlc.Queries) *gin.Engine {
	r := gin.Default()

	apiGroup := r.Group("/api")
	api.UserRoutes(apiGroup, queries)

	return r
}
