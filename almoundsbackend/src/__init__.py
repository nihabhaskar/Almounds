from src.api.loadinfo import load_bp
from src.api.user import user_bp
from .setup import app

app.register_blueprint(load_bp, url_prefix="/api/loads")
app.register_blueprint(user_bp, url_prefix="/api/users")
