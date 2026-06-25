from flask import Flask, request
from flask_cors import CORS

import json
import helper_functions

app = Flask(__name__)
CORS(app, origins=["http://127.0.0.1:*", "http://localhost:*"])

members = [
    {"id": 1, "name": "Joe", "position": "Lead"}
]

@app.route("/")
def home():
    return {"message": "You are home!"}

@app.route("/users", methods=["GET", "POST"])
def users():
    if request.method == "GET":
        return {"users": members}
    if request.method == "POST":
        data = request.json
        if data.get("name"):
            member = {
                "id": helper_functions.get_new_id(members),
                "name": data.get("name"),
                "position": data.get("position", "Associate")
            }
            members.append(member)
            return (member, 201)
        return "Failed to create member", 400