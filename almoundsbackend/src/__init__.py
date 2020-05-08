#from flask import Flask, jsonify
from src.api.loadinfo import load_bp
from src.api.user import user_bp
from .setup import app

#app = Flask(__name__)
app.register_blueprint(load_bp, url_prefix="/api/load")
app.register_blueprint(user_bp, url_prefix="/api/users")

# @app.route("/")
# def hello_world():
   # return jsonify(hello="world")
