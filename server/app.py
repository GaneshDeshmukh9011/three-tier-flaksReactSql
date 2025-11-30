from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

from models import db, User, Blog
from config import DATABASE_URI

app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URI
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

# Create tables
with app.app_context():
    db.create_all()


# -------------------------
# AUTH ROUTES
# -------------------------

@app.post("/auth/signup")
def signup():
    data = request.json
    user = User(
        email=data["email"],
        username=data["username"],
        password=data["password"],  # Plain password (simple)
        is_admin= False
    )
    db.session.add(user)
    db.session.commit()
    return jsonify({"message": "Signup successful"})


@app.post("/auth/login")
def login():
    data = request.json
    username = data["username"]
    password = data["password"]

    user = User.query.filter_by(username=username, password=password).first()
    if user is None:
        return jsonify({"error": "Invalid credentials"}), 401

    return jsonify({
        "message": "Login success",
        "user": {
            "id": user.id,
            "email": user.email,
            "username": user.username,
            "is_admin": user.is_admin
        }
    })


# -------------------------
# BLOG ROUTES
# -------------------------

@app.post("/blog/add")
def add_blog():
    data = request.json
    blog = Blog(
        title=data["title"],
        genre=data["genre"],
        content=data["content"],
        author_id=data["author_id"]
    )
    db.session.add(blog)
    db.session.commit()
    return jsonify({"message": "Blog added successfully"})


@app.get("/blog/blogs")
def get_blogs():
    blogs = Blog.query.all()
    result = []
    for b in blogs:
        result.append({
            "id": b.id,
            "title": b.title,
            "genre": b.genre,
            "content": b.content,
            "author": b.author.username
        })
    return jsonify(result)


@app.get("/blog/blog/<int:id>")
def get_blog(id):
    b = Blog.query.get_or_404(id)
    return jsonify({
        "id": b.id,
        "title": b.title,
        "genre": b.genre,
        "content": b.content,
        "author": b.author.username
    })


@app.get("/blog/myblogs/<int:user_id>")
def my_blogs(user_id):
    blogs = Blog.query.filter_by(author_id=user_id).all()
    result = []
    for b in blogs:
        result.append({
            "id": b.id,
            "title": b.title,
            "genre": b.genre,
            "content": b.content
        })
    return jsonify(result)


# -------------------------
# EDIT BLOG (Admin & Owner)
# -------------------------
@app.put("/blog/edit/<int:id>")
def edit_blog(id):
    data = request.json
    user_id = data.get("user_id")
    if not user_id:
        return jsonify({"error": "Missing user_id"}), 400

    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    blog = Blog.query.get_or_404(id)

    # Only admin or owner can edit
    if blog.author_id != user.id and not user.is_admin:
        return jsonify({"error": "Permission denied"}), 403

    blog.title = data["title"]
    blog.genre = data["genre"]
    blog.content = data["content"]

    db.session.commit()
    return jsonify({"message": "Blog updated successfully"})


# -------------------------
# DELETE BLOG (Admin & Owner)
# -------------------------
@app.delete("/blog/delete/<int:id>")
def delete_blog(id):
    user_id = request.args.get("user_id")
    if not user_id:
        return jsonify({"error": "Missing user_id"}), 400

    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    blog = Blog.query.get_or_404(id)

    # Only admin or owner can delete
    if blog.author_id != int(user_id) and not user.is_admin:
        return jsonify({"error": "Permission denied"}), 403

    db.session.delete(blog)
    db.session.commit()
    return jsonify({"message": "Blog deleted"})


# -------------------------
# RUN SERVER
# -------------------------
if __name__ == "__main__":
    app.run(debug=True)
