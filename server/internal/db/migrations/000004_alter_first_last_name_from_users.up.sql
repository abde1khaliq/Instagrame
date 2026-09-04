ALTER TABLE users ADD COLUMN full_name VARCHAR(255);

UPDATE users SET full_name = first_name || ' ' || last_name;

ALTER TABLE users
    ALTER COLUMN full_name SET NOT NULL,
    DROP COLUMN first_name,
    DROP COLUMN last_name;