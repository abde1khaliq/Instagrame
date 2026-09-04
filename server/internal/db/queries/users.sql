-- name: CreateUser :one
INSERT INTO users (username, first_name, last_name, email, password_hash)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: GetUserByEmail :one
SELECT * FROM users WHERE email = $1;