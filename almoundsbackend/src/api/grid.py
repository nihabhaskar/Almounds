from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.grid import Grid


grid_bp = Blueprint('grids', __name__)
CORS(grid_bp, supports_credentials=True)

# TESTS
# 1. create a grid with valid input -- pass, 201
# 2. create a grid with repeat name -- pass, 301
# 3. create a grid with invalid input -- 500
@grid_bp.route('/creategrid', methods=['POST'])
def create_grid():
    '''
    Creates a new grid based on the passed in information and adds it to the
    database.\n
    Params: None.\n
    Returns:\n
    301 if an error occurs and the grid is not created\n
    201 if the grid is successfully created\n
    '''
    cells = request.json['cells']
    location = request.json['location']
    rows = request.json['rows']
    columns = request.json['columns']

    g = Grid.find_by_location_name(location)
    if g is not None:
        return jsonify({'reason': 'location name already exists'}), 301
    Grid.create_grid(cells, location, rows, columns)
    return jsonify({'reason': 'grid created'}), 201

# TESTS
# 1. delete grid that does not exist - pass, 400
# 2. delete grid that has already been deleted - pass, 400
# 3. delete valid grid - pass, 200
@grid_bp.route('/deletegrid', methods=['PUT'])
def delete_grid():
    '''
    Deletes a grid in the database based on an id.\n
    Params: None.\n
    Returns:\n
    400 if the grid does not exist or is already deleted\n
    200 if the grid is deleted\n
    '''
    name = request.json['location']

    g = Grid.find_by_location_name(name)
    if g is None:
        return jsonify({'reason': 'grid does not exist'}), 400
    if g.is_deleted is True:
        return jsonify({'reason': 'grid is already deleted'}), 400
    g.delete_grid()
    return jsonify({'reason': 'grid deleted'}), 200

# TESTS
# 1. restore valid grid - pass, 200
# 2. restore grid that is not deleted - pass, 400
# 2. restore grid that does not exist - pass, 400
@grid_bp.route('/restoregrid', methods=['PUT'])
def restore_grid():
    '''
    Deletes a grid in the database based on an id.\n
    Params: None.\n
    Returns:\n
    400 if the grid does not exist or is not deleted\n
    200 if the grid is deleted\n
    '''
    name = request.json['location']

    g = Grid.find_by_location_name(name)
    if g is None:
        return jsonify({'reason': 'grid does not exist'}), 400
    if g.is_deleted is False:
        return jsonify({'reason': 'grid has not been deleted'}), 400
    g.restore_grid()
    return jsonify({'reason': 'grid restored'}), 200

# TESTS
# 1. modify dimensions with valid arguments - pass, 200
# 2. modify dimensions with nonexistent grid - pass, 400
@grid_bp.route('/editgriddimensions', methods=['PUT'])
def modify_grid_dimensions():
    '''
    Edits the number of rows and columns of a grid.\n
    Params: None.\n
    Returns.\n
    400 if the grid does not exist.\n
    200 if the dimensions of the grid are modified.\n
    '''
    name = request.json['location']
    rows = request.json['rows']
    columns = request.json['columns']
    cells = request.json['cells']

    g = Grid.find_by_location_name(name)
    if g is None:
        return jsonify({'reason': 'grid does not exist'}), 400
    g.set_dimensions(rows, columns, cells)
    return jsonify({'reason': 'grid dimensions modified'}), 200

@grid_bp.route('/editgridlocation', methods=['PUT'])
def modify_grid_location():
    '''
    Edits the number of rows and columns of a grid.\n
    Params: None.\n
    Returns.\n
    400 if the grid does not exist.\n
    200 if the dimensions of the grid are modified.\n
    '''
    name = request.json['location']

    g = Grid.find_by_id(request.json['id'])
    grid = Grid.find_by_location_name(name)
    if g is None:
        return jsonify({'reason': 'grid does not exist'}), 400
    if grid is not None:
        return jsonify({'reason': 'grid already exists'}), 400
    g.set_grid_location(name)
    return jsonify({'reason': 'grid location modified'}), 200

# TESTS
# 1. active grids exist - pass, 200 + list of active grids
# 2. no active grids - pass, 400
@grid_bp.route('/getallactivegrids', methods=['GET'])
def get_active_grids():
    '''
    Gets all grids in the database that have not been deleted.\n
    Params: None.\n
    Returns:\n
    400 if there are no active grids
    200 if the active grids are returned
    '''
    grids = Grid.find_all_active_grids()
    if grids is None:
        return jsonify({'reason': 'no active grids found'}), 400
    return ({'reason': 'active grids are found', 'grids': list(map(lambda grid:
            grid.to_json(), grids))}), 200

# TESTS
# 1. deleted grids exist - pass, 200 + list of deleted grids
# 2. no deleted grids exist - pass, 400
@grid_bp.route('/getalldeletedgrids', methods=['GET'])
def get_deleted_grids():
    '''
    Gets all grids in the database that have been deleted.\n
    Params: None.\n
    Returns:\n
    400 if there are no deleted grids
    200 if the deleted grids are returned
    '''
    grids = Grid.find_all_deleted_grids()
    if grids is None:
        return jsonify({'reason': 'no deleted grids found'}), 400
    return ({'reason': 'deleted grids are found', 'grids': list(map(lambda grid: 
                grid.to_json(), grids))}), 200

# TESTS
# 1. grid does not exist - pass, 400
# 2. grid exists - pass, 200 + grid info in json
@grid_bp.route('/getgrid', methods=['GET'])
def get_grid():
    '''
    Gets the information for a grid in the databse based on the passed in name.\n
    Params: None.\n
    Returns:\n
    400 if the grid does not exist
    200 if the grid exists, grid information in json format
    '''
    name = request.args.get('location')
    grid = Grid.find_by_location_name(name)
    if grid is None:
        return jsonify({'reason': 'grid does not exist'}), 400
    return ({'reason': 'grid found', 'grid': grid.to_json()}), 200
