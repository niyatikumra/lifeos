from flask import Blueprint, request, jsonify
from models import db, Task
from datetime import datetime
from routes.protected import token_required
from datetime import datetime

tasks_bp = Blueprint("tasks", __name__)

# ✅ GET TASKS (USER-SPECIFIC)
@tasks_bp.route("/tasks", methods=["GET"])
@token_required
def get_tasks():
    try:
        user_id = request.user_id  # ✅ correct user

        tasks = Task.query.filter_by(user_id=user_id).all()

        return jsonify([
            {
                "id": t.id,
                "title": t.title,
                "description": t.description,
                "priority": t.priority,
                "due_date": t.due_date,
                "status": t.status
            }
            for t in tasks
        ])
    except Exception as e:
        print("GET ERROR:", e)
        return jsonify({"error": str(e)}), 500


# ✅ ADD TASK
@tasks_bp.route("/tasks", methods=["POST"])
@token_required
def add_task():
    try:
        data = request.get_json()
        user_id = request.user_id  # ✅ correct user
        

        task = Task(
            user_id=user_id,
            title=data.get("title"),
            description=data.get("description"),
            priority=data.get("priority"),
            due_date=data.get("due_date"),
            status="Pending",
            created_at=datetime.utcnow().isoformat()
        )

        db.session.add(task)
        db.session.commit()

        return jsonify({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "due_date": task.due_date,
            "status": task.status
        })

    except Exception as e:
        print("POST ERROR:", e)
        return jsonify({"error": str(e)}), 500


# ✅ DELETE TASK (SECURE)
@tasks_bp.route("/tasks/<int:id>", methods=["DELETE"])
@token_required
def delete_task(id):
    try:
        user_id = request.user_id

        task = Task.query.filter_by(id=id, user_id=user_id).first()

        if not task:
            return jsonify({"error": "Task not found"}), 404

        db.session.delete(task)
        db.session.commit()

        return jsonify({"message": "Task deleted"})

    except Exception as e:
        print("DELETE ERROR:", e)
        return jsonify({"error": str(e)}), 500
    
@tasks_bp.route("/tasks/upcoming", methods=["GET"])
@token_required
def upcoming_tasks():
    try:
        user_id = request.user_id

        # get pending tasks
        tasks = Task.query.filter_by(user_id=user_id, status="Pending").all()

        # sort by due date
        tasks_sorted = sorted(tasks, key=lambda t: t.due_date)

        # take only 5
        tasks_sorted = tasks_sorted[:5]

        return jsonify([
            {
                "id": t.id,
                "title": t.title,
                "due_date": t.due_date,
                "priority": t.priority
            }
            for t in tasks_sorted
        ])
    
    except Exception as e:
        print("UPCOMING ERROR:", e)
        return jsonify({"error": str(e)}), 500
    
    

@tasks_bp.route("/tasks/overdue", methods=["GET"])
@token_required
def overdue_tasks():
    try:
        user_id = request.user_id
        today = datetime.today().strftime("%Y-%m-%d")

        tasks = Task.query.filter_by(user_id=user_id, status="Pending").all()

        overdue = [t for t in tasks if t.due_date < today]

        return jsonify([
            {
                "id": t.id,
                "title": t.title,
                "due_date": t.due_date,
                "priority": t.priority
            }
            for t in overdue
        ])

    except Exception as e:
        print("OVERDUE ERROR:", e)
        return jsonify({"error": str(e)}), 500
    
@tasks_bp.route("/tasks/<int:id>", methods=["PUT"])
@token_required
def update_task(id):
    try:
        user_id = request.user_id

        task = Task.query.filter_by(id=id, user_id=user_id).first()

        if not task:
            return jsonify({"error": "Task not found"}), 404

        data = request.get_json()

        task.status = data.get("status", task.status)

        if task.status == "Completed":
            task.completed_at = datetime.utcnow().isoformat()

        db.session.commit()

        return jsonify({"message": "Task updated"})

    except Exception as e:
        print("UPDATE ERROR:", e)
        return jsonify({"error": str(e)}), 500