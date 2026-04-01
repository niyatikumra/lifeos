from flask import Blueprint, request, jsonify
from models import db, Mood
from datetime import datetime
import jwt
from config import SECRET_KEY

mood_bp = Blueprint("mood_bp", __name__)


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


# -------- ADD MOOD --------
@mood_bp.route("/moods", methods=["POST"])
def add_mood():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    data = request.json

    mood = data.get("mood")
    note = data.get("note")
    from datetime import datetime

    date = datetime.strptime(data.get("date"), "%Y-%m-%d").date() 

    existing = Mood.query.filter_by(user_id=user_id, date=date).first()

    if existing:
        existing.mood = mood
        existing.note = note
        db.session.commit()

        return jsonify({"msg": "Mood updated successfully"}), 200

    new_mood = Mood(
        user_id=user_id,
        mood=mood,
        note=note,
        date=date
    )

    db.session.add(new_mood)
    db.session.commit()

    return jsonify({"msg": "Mood added successfully"}), 201


# -------- GET MOOD HISTORY --------
@mood_bp.route("/moods", methods=["GET"])
def get_moods():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    moods = Mood.query.filter_by(user_id=user_id).order_by(Mood.date.desc()).all()

    result = []

    for m in moods:
        result.append({
            "id": m.id,
            "mood": m.mood,
            "note": m.note,
            "date": m.date.strftime("%Y-%m-%d")
        })

    return jsonify(result), 200


# -------- WEEKLY MOOD ANALYZER --------
from datetime import datetime, timedelta


@mood_bp.route("/moods/weekly", methods=["GET"])
def weekly_mood():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    today = datetime.today().date()

    # Monday find karo
    start_of_week = today - timedelta(days=today.weekday())

    moods = Mood.query.filter(
        Mood.user_id == user_id,
        Mood.date >= start_of_week
    ).all()

    result = {
        "happy": 0,
        "calm": 0,
        "neutral": 0,
        "sad": 0,
        "stressed": 0,
        "tired": 0
    }

    for m in moods:
        if m.mood in result:
            result[m.mood] += 1

    return jsonify(result)



@mood_bp.route("/moods/calendar", methods=["GET"])
def mood_calendar():

    user_id, error_response, status = extract_user()
    if error_response:
        return error_response, status

    moods = Mood.query.filter_by(user_id=user_id).all()

    result = []

    for m in moods:
        result.append({
            "date": m.date.strftime("%Y-%m-%d"),
            "mood": m.mood
        })

    return jsonify(result), 200