from src.api.loadinfo import load_bp
from src.api.user import user_bp
from src.api.elevator import elevator_bp
from src.api.gridCell import grid_cell_bp
from .api.grid import grid_api_bp as grid_bp
from .setup import app

# app = Flask(__name__)
app.register_blueprint(elevator_bp, url_prefix="/api/elevators")
app.register_blueprint(grid_cell_bp, url_prefix="/api/grid_cells")
app.register_blueprint(grid_bp, url_prefix="/api/grids")
app.register_blueprint(load_bp, url_prefix="/api/loads")
app.register_blueprint(user_bp, url_prefix="/api/users")
