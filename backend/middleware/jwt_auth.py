from functools import wraps
from flask import request, jsonify
import jwt
from config import SECRET_KEY

def jwt_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return jsonify({"msg": "Token missing"}), 401

        try:
            token = auth_header.split(" ")[1]  # Bearer <token>
            payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
            request.user_id = payload["user_id"]
        except Exception:
            return jsonify({"msg": "Invalid or expired token"}), 401

        return f(*args, **kwargs)
    return decorated