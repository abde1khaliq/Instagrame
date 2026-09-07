ALTER TABLE users
    ADD COLUMN profile_id INT NOT NULL REFERENCES profiles(id)