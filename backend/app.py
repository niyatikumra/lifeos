import os
from urllib import request
from flask import Flask, jsonify
from flask_cors import CORS
from routes.auth import auth_bp
from routes.protected import protected_bp
from models import db
from routes.expenses import expense_bp
from routes.moods import mood_bp
from routes.tasks import tasks_bp

basedir = os.path.abspath(os.path.dirname(__file__))

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'lifeos.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)



app.register_blueprint(auth_bp, url_prefix="/api")
app.register_blueprint(protected_bp, url_prefix="/api")
app.register_blueprint(expense_bp, url_prefix="/api")
app.register_blueprint(mood_bp, url_prefix="/api")
app.register_blueprint(tasks_bp, url_prefix="/api")

@app.route("/")
def home():
    return "LifeOS backend is running 🚀"

@app.route("/api/health")
def health():
    return {
        "status": "ok",
        "service": "LifeOS backend"
    }


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        print("DB PATH:", app.config['SQLALCHEMY_DATABASE_URI'])

    app.run(debug=True)