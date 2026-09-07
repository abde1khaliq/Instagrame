ALTER TABLE users
    ADD COLUMN first_name VARCHAR(255),
    ADD COLUMN last_name VARCHAR(255);

UPDATE users SET
    first_name = split_part(full_name, ' ', 1),
    last_name  = substring(full_name FROM position(' ' IN full_name) + 1);

ALTER TABLE users
    ALTER COLUMN first_name SET NOT NULL,
    ALTER COLUMN last_name SET NOT NULL,
    DROP COLUMN full_name;