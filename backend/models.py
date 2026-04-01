# backend/models.py

from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    
from datetime import datetime

class Expense(db.Model):
    __tablename__ = "expenses"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    amount = db.Column(db.Float, nullable=False)

    category = db.Column(db.String(100), nullable=False)

    note = db.Column(db.String(255), nullable=True)

    expense_date = db.Column(db.Date, nullable=False)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )
    
class Mood(db.Model):
    
    __tablename__ = "moods"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    mood = db.Column(
        db.String(50),
        nullable=False
    )

    note = db.Column(
        db.Text,
        nullable=True
    )

    date = db.Column(
        db.Date,
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )
    
class Task(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
    db.Integer,
    db.ForeignKey("users.id"),
    nullable=False
)
    title = db.Column(db.String(200))
    description = db.Column(db.Text)
    priority = db.Column(db.String(50))
    due_date = db.Column(db.String(50))
    status = db.Column(db.String(50))
    created_at = db.Column(db.String(100))
    completed_at = db.Column(db.String(100))