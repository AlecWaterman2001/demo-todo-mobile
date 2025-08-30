from __future__ import annotations
from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Todo




def create_app() -> Flask:
app = Flask(__name__)
# SQLite for simplicity; can swap to Postgres later.
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
CORS(app) # Allow mobile dev on LAN.


db.init_app(app)
with app.app_context():
db.create_all()


@app.get("/health")
def health():
return {"status": "ok"}


@app.get("/todos")
def list_todos():
todos = Todo.query.order_by(Todo.id.desc()).all()
return jsonify([t.to_dict() for t in todos])


@app.post("/todos")
def create_todo():
data = request.get_json(force=True, silent=True) or {}
text = (data.get("text") or "").strip()
if not text:
return {"error": "text is required"}, 400
todo = Todo(text=text)
db.session.add(todo)
db.session.commit()
return todo.to_dict(), 201


@app.put("/todos/<int:todo_id>")
def toggle_todo(todo_id: int):
todo = Todo.query.get_or_404(todo_id)
todo.done = not todo.done
db.session.commit()
return todo.to_dict()


@app.delete("/todos/<int:todo_id>")
def delete_todo(todo_id: int):
todo = Todo.query.get_or_404(todo_id)
db.session.delete(todo)
db.session.commit()
return {"message": "deleted"}


return app




if __name__ == "__main__":
# 0.0.0.0 exposes to LAN; use your machine IP in the mobile app.
app = create_app()
app.run(host="0.0.0.0", port=5000, debug=True)