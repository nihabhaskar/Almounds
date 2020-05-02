from .setup import app

from .api.grid import grid_api_bp as gapi

#app = Flask(__name__)
app.register_blueprint(gapi, url_prefix="/api/grid")




#@app.route("/")
#def hello_world():
#    return jsonify(hello="world")