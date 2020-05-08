#from flask import Flask, jsonify
from src.api.loadinfo import load_bp
from .setup import app

#app = Flask(__name__)
app.register_blueprint(load_bp, url_prefix="/api/load")


# @app.route("/")
# def hello_world():
#     return jsonify(hello="world")