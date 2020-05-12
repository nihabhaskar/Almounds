from .setup import app

from .api.grid import grid_api_bp as gapi
from src.api.user import user_bp

# app = Flask(__name__)
app.register_blueprint(user_bp, url_prefix="/api/users")
app.register_blueprint(gapi, url_prefix="/api/grids")

# @app.route("/")
# def hello_world():
# return jsonify(hello="world")
