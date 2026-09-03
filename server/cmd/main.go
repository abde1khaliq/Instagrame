package main

import (
	"context"
	"log"
	"os"

	"github.com/abde1khaliq/Instagrame/internal/db"
	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/abde1khaliq/Instagrame/internal/router"
)

func main() {
	ctx := context.Background()

	connStr := os.Getenv("DATABASE_URL")
	if connStr == "" {
		log.Fatal("DATABASE_URL is not set")
	}

	pool, err := db.NewPool(ctx, connStr)
	if err != nil {
		log.Fatalf("database connection failed: %v", err)
	}
	defer pool.Close()

	queries := sqlc.New(pool)

	r := router.Setup(queries)
	r.Run(":8080")
}
