package models

// Asset model will store each investment or stock details
type Asset struct {
    ID           int     `db:"id" json:"id"`
    UserID       int     `db:"user_id" json:"user_id"`
    Name         string  `db:"name" json:"name"`
    Type         string  `db:"type" json:"type"` // e.g., "stock", "crypto", "mutual fund"
    Quantity     float64 `db:"quantity" json:"quantity"`
    BuyPrice     float64 `db:"buy_price" json:"buy_price"`
    CurrentPrice float64 `db:"current_price" json:"current_price"`
}
