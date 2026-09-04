-- name: CreateSession :one
INSERT INTO sessions (user_id, token, expires_at) 
VALUES ($1, $2, $3) 
RETURNING *;