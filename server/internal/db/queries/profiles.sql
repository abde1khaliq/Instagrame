-- name: CreateProfile :one
INSERT INTO profiles DEFAULT VALUES
RETURNING *;

-- name: GetUserProfileByUserID :one
SELECT * FROM profiles WHERE id = $1;

-- name: UpdateUserProfile :one
UPDATE profiles
SET bio = COALESCE(sqlc.narg('bio'), bio),
    birthday = COALESCE(sqlc.narg('birthday'), birthday)
WHERE id = $1
RETURNING *;