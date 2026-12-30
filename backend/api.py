from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Calculation, User
from datetime import datetime

api_bp = Blueprint('api', __name__)

@api_bp.post('/calculate')
@jwt_required()
def calculate():
    data = request.json
    calc = Calculation(
        platform=data['platform'],
        gross=data['grossEarnings'],
        distance=data['distanceKm'],
        hours_worked=data['hoursWorked'],
        fuel_price=data['fuelPrice'],
        mileage=data['mileage'],
        maintenance_per_km=data['maintenancePerKm'],
        user_id=get_jwt_identity()
    )
    db.session.add(calc)
    db.session.commit()
    return jsonify({
        'id': calc.id,
        'netProfit': calc.net_profit,
        'hourlyRate': calc.hourly_rate,
        'totalExpenses': calc.total_expenses,
        'fuelCost': calc.fuel_cost,
        'maintenanceCost': calc.maintenance_cost,
        'profitMargin': calc.profit_margin,
        'costPerKm': calc.cost_per_km,
        'timestamp': calc.created_at.isoformat()
    })

@api_bp.get('/history')
@jwt_required()
def history():
    calculations = Calculation.query.filter_by(user_id=get_jwt_identity()).order_by(Calculation.created_at.desc()).all()
    return jsonify([{
        'id': c.id,
        'platform': c.platform,
        'gross': c.gross,
        'distance': c.distance,
        'hours': c.hours_worked,
        'netProfit': c.net_profit,
        'totalExpenses': c.total_expenses,
        'fuelCost': c.fuel_cost,
        'maintenanceCost': c.maintenance_cost,
        'profitMargin': c.profit_margin,
        'costPerKm': c.cost_per_km,
        'created_at': c.created_at.isoformat()
    } for c in calculations])

@api_bp.get('/profile')
@jwt_required()
def profile():
    user = User.query.get(get_jwt_identity())
    return jsonify({'email': user.email, 'created_at': user.created_at.isoformat()})