package config

import (
    "fmt"
    "log"
    "os"

    "github.com/jmoiron/sqlx"
    _ "github.com/lib/pq"
    "github.com/joho/godotenv"
)

var DB *sqlx.DB

func ConnectDB() {
    // Load .env file
    err := godotenv.Load()
    if err != nil {
        log.Fatal("Error loading .env file")
    }

    dbURL := os.Getenv("DATABASE_URL")
    DB, err = sqlx.Connect("postgres", dbURL)
    if err != nil {
        log.Fatal(" Could not connect to database:", err)        
    }

    fmt.Println(" Connected to Database!")
}

func CreateSchema() {
    schema := `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS assets (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        type VARCHAR(50) NOT NULL,
        quantity DECIMAL(15, 6) NOT NULL,
        buy_price DECIMAL(15, 2) NOT NULL,
        current_price DECIMAL(15, 2) NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );`

    _, err := DB.Exec(schema)
    if err != nil {
        log.Fatal(" Failed to create schema:", err)
    }
    fmt.Println(" Database schema initialized successfully!")
}
