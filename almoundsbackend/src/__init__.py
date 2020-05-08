#from flask import Flask, jsonify
from src.api.elevator import elevator_bp
from .setup import app

# app = Flask(__name__)
app.register_blueprint(elevator_bp, url_prefix="/api/elevators")