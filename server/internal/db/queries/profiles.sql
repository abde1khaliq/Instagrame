-- name: CreateProfile :one
INSERT INTO profiles (user_id) VALUES ($1)
RETURNING *;