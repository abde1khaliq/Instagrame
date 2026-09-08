docker start instagrame-test-db
export TEST_DATABASE_URL="postgresql://postgres:postgres@localhost:5433/instagrame_test?sslmode=disable"
cd server/
go test ./tests/... -v