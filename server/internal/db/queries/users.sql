-- name: CreateUser :one
INSERT INTO users (username, profile_id, full_name, email, password_hash)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: GetUserByEmail :one
SELECT * FROM users WHERE email = $1;

-- name: GetUserById :one
SELECT * FROM users WHERE id = $1;

-- name: UpdateUser :one
UPDATE users
SET username = COALESCE(sqlc.narg('username'), username),
    email = COALESCE(sqlc.narg('email'), email),
    full_name = COALESCE(sqlc.narg('full_name'), full_name)
WHERE id = $1
RETURNING *;

-- name: GetAllUsers :many
SELECT id, username, email, password_hash, created_at, updated_at, full_name, profile_id FROM users
ORDER BY created_at DESC;