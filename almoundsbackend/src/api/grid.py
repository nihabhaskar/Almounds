from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.grid import Grid

grid_api_bp = Blueprint('grid_api', __name__)
CORS(grid_api_bp, supports_credentials=True)


@grid_api_bp.route('/create_grid', methods=['POST'])
def create_grid():
    cells = request.json['cells']
    location = request.json['location']
    rows = request.json['rows']
    columns = request.json['columns']

    Grid.creae_grid(cells, location, rows, columns)

    return jsonify({'reason': 'grid created'}), 200


@grid_api_bp.route('/delete_grid', methods=['PUT'])
def delete_grid():
    id = request.json['id']
    
