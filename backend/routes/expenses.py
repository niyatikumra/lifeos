from flask import Blueprint, request, jsonify
from models import db, Expense
from datetime import datetime
import jwt
from config import SECRET_KEY

expense_bp = Blueprint("expense_bp", __name__)


# -------- TOKEN EXTRACT FUNCTION --------
def extract_user():
    auth_header = request.headers.get("Authorization")

    if not auth_header:
        return None, jsonify({"msg": "Token missing"}), 401

    if not auth_header.startswith("Bearer "):
        return None, jsonify({"msg": "Invalid token format"}), 401

    token = auth_header.split(" ")[1]

    try:
        decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return decoded["user_id"], None, None
    except jwt.ExpiredSignatureError:
        return None, jsonify({"msg": "Token expired"}), 401
    except jwt.InvalidTokenError:
        return None, jsonify({"msg": "Invalid token"}), 401


# -------- ADD EXPENSE --------
@expense_bp.route("/expenses", methods=["POST"])
def add_expense():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    data = request.json

    amount = data.get("amount")
    category = data.get("category")
    note = data.get("note")
    expense_date = data.get("expense_date")

    if not amount or not category or not expense_date:
        return jsonify({"msg": "Missing fields"}), 400

    expense = Expense(
        user_id=user_id,
        amount=float(amount),
        category=category,
        note=note,
        expense_date=datetime.strptime(expense_date, "%Y-%m-%d").date()
    )

    db.session.add(expense)
    db.session.commit()

    return jsonify({"msg": "Expense added"}), 201


# -------- GET ALL EXPENSES --------
@expense_bp.route("/expenses", methods=["GET"])
def get_expenses():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    category = request.args.get("category")
    from_date = request.args.get("from")
    to_date = request.args.get("to")

    # Base query
    query = Expense.query.filter_by(user_id=user_id)

    # Category filter
    if category:
        query = query.filter(Expense.category.ilike(f"%{category}%"))

    # From date filter
    if from_date:
        from_date = datetime.strptime(from_date, "%Y-%m-%d").date()
        query = query.filter(Expense.expense_date >= from_date)

    # To date filter
    if to_date:
        to_date = datetime.strptime(to_date, "%Y-%m-%d").date()
        query = query.filter(Expense.expense_date <= to_date)

    expenses = query.all()

    result = []

    for e in expenses:
        result.append({
            "id": e.id,
            "amount": e.amount,
            "category": e.category,
            "note": e.note,
            "expense_date": e.expense_date.strftime("%Y-%m-%d")
        })

    return jsonify(result), 200


# -------- EXPENSE SUMMARY --------
@expense_bp.route("/expenses/summary", methods=["GET"])
def expense_summary():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    expenses = Expense.query.filter_by(user_id=user_id).all()

    total = sum(e.amount for e in expenses)

    breakdown = {}

    for e in expenses:
        breakdown[e.category] = breakdown.get(e.category, 0) + e.amount

    return jsonify({
        "total_spent": total,
        "category_breakdown": breakdown
    }), 200


# -------- DELETE EXPENSE --------
@expense_bp.route("/expenses/<int:id>", methods=["DELETE"])
def delete_expense(id):

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    expense = Expense.query.filter_by(id=id, user_id=user_id).first()

    if not expense:
        return jsonify({"msg": "Expense not found"}), 404

    db.session.delete(expense)
    db.session.commit()

    return jsonify({"msg": "Expense deleted"}), 200


# -------- UPDATE EXPENSE --------
@expense_bp.route("/expenses/<int:id>", methods=["PUT"])
def update_expense(id):

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    data = request.get_json()

    expense = Expense.query.filter_by(id=id, user_id=user_id).first()

    if not expense:
        return jsonify({"msg": "Expense not found"}), 404

    expense.category = data.get("category", expense.category)
    expense.amount = data.get("amount", expense.amount)

    if data.get("expense_date"):
        expense.expense_date = datetime.strptime(
            data.get("expense_date"), "%Y-%m-%d"
        ).date()

    expense.note = data.get("note", expense.note)

    db.session.commit()

    return jsonify({"msg": "Expense updated successfully"}), 200