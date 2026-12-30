from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    calculations = db.relationship('Calculation', backref='user', lazy=True, cascade="all, delete-orphan")

class Calculation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    platform = db.Column(db.String(50), nullable=False)
    gross = db.Column(db.Float, nullable=False)
    distance = db.Column(db.Float, nullable=False)
    hours_worked = db.Column(db.Float, nullable=False)
    fuel_price = db.Column(db.Float, nullable=False)
    mileage = db.Column(db.Float, nullable=False)
    maintenance_per_km = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

    @property
    def fuel_cost(self):
        return round((self.distance / self.mileage) * self.fuel_price, 2)

    @property
    def maintenance_cost(self):
        return round(self.distance * self.maintenance_per_km, 2)

    @property
    def total_expenses(self):
        return round(self.fuel_cost + self.maintenance_cost, 2)

    @property
    def net_profit(self):
        return round(self.gross - self.total_expenses, 2)

    @property
    def hourly_rate(self):
        return round(self.net_profit / self.hours_worked, 2) if self.hours_worked else 0

    @property
    def profit_margin(self):
        return round((self.net_profit / self.gross) * 100, 2) if self.gross else 0

    @property
    def cost_per_km(self):
        return round(self.total_expenses / self.distance, 2) if self.distance else 0