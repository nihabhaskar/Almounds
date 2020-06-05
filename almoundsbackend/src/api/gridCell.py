from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.gridCell import Grid_Cell
from ..models.elevator import Elevator

grid_cell_bp = Blueprint('gridCell', __name__)
CORS(grid_cell_bp, supports_credentials=True)


@grid_cell_bp.route("/findgridcellbyid", methods=['GET'])
def get_grid_cell_by_id():
    '''
    Returns a grid cell in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell in the database\n
    200 if grid cell is found in the database and the grid cell in
    json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is not None:
        return jsonify({'reason': 'grid cell exists in the database',
                        'grid_cell': grid_cell.to_json()}), 200
    return jsonify({'reason': 'Grid cell does not exist in the database'}), 400


@grid_cell_bp.route("/findgridcellbylocation", methods=['GET'])
def get_grid_cell_by_location():
    '''
    Returns a grid cell in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell in the database\n
    200 if grid cell is found in the database and the grid cell in
    json format\n
    '''
    row = request.args.get('row')
    col = request.args.get('col')
    grid = request.args.get('grid')
    grid_cell = Grid_Cell.find_grid_cell_by_location(row, col, grid)
    if grid_cell is not None:
        return jsonify({'reason': 'grid cell exists in the database',
                        'grid_cell': grid_cell.to_json()}), 200
    return jsonify({'reason':
                    'Grid cell does not exist in the database'}), 400


@grid_cell_bp.route("/deleteallcellsofgrid", methods=['PUT'])
def delete_all_cells_of_grid():
    '''
    Deletes all the cells of a particular grid\n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cells in the database\n
    200 if grid cells are found in the database and the grid cells in
    json format\n
    '''
    grid = request.json['grid']
    grid_cells = Grid_Cell.get_all_cells_in_grid(grid)
    if grid_cells is not None:
        for cell in grid_cells:
            cell.delete_grid_cell()
        return jsonify({'reason': 'Matching grid cells exist in the database',
                        'grid_cells':
                        list(map(lambda Grid_Cell: Grid_Cell.to_json(),
                                 grid_cells))}), 200
    return jsonify({'reason':
                    'Grid cell does not exist in the database'}), 400


@grid_cell_bp.route("/addgridcell", methods=['POST'])
def create_grid_cell():
    '''
    Creates a new grid cell in the database\n
    Params:\n
    None\n
    Return:\n
    201 if the grid cell is successfully created in the database\n
    301 if the grid cell already exists in the database\n
    '''
    row = request.json['row']
    col = request.json['col']
    grid = request.json['grid']
    block = str(row//5+1) + str(col//5+1)

    if Grid_Cell.find_grid_cell_by_location(row, col, grid) is None:
        Grid_Cell.create_grid_cell(row, col, grid, block)
        return jsonify({'reason': 'Grid cell is created'}), 201
    return jsonify({'reason': 'Grid cell already exists'}), 301


@grid_cell_bp.route("/findsameloadinfo", methods=['GET'])
def get_same_load_info():
    '''
    Returns all grid cells in the database in json format
    with the same type of grower, almond, handler,\n
    shell type and field \n
    Params:\n
    None\n
    Return:\n
    400 if there are no matching grid cells\n
    200 if matching grid cells are in the database and the grid cells
    in json format\n
    '''
    curr_grower = request.args.get('curr_grower')
    curr_almond = request.args.get('curr_almond')
    curr_field = request.args.get('curr_field')
    curr_handler = request.args.get('curr_handler')
    inshell = request.args.get('inshell')
    grid_cells = Grid_Cell.find_same_load_info(curr_grower,
                                               curr_almond,
                                               curr_field,
                                               curr_handler, inshell)
    if grid_cells is None:
        return jsonify({'reason':
                        'Matching grid cell do not exist in the database'}), 400

    return jsonify({'reason': 'Matching grid cells exist in the database',
                    'grid_cells':
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200


@grid_cell_bp.route("/findsamealmond", methods=['GET'])
def get_same_almond():
    '''
    Returns all grid cells in the database in json format with the
    same almond type.\n
    Params:\n
    None\n
    Return:\n
    400 if there are no matching grid cells\n
    200 if matching grid cells are in the database and the grid cells
    in json format\n
    '''
    grid_cells = Grid_Cell.find_same_almond(request.args.get('curr_almond'))
    if grid_cells is None:
        return jsonify({'reason':
                        'Matching grid cell do not exist in the database'}), 400

    return jsonify({'reason': 'Matching grid cells exist in the database',
                    'grid_cells':
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200


@grid_cell_bp.route("/findemptygridcells", methods=['GET'])
def get_empty_grid_cells():
    '''
    Returns all grid cells in the database in json format that are empty.\n
    Params:\n
    None\n
    Return:\n
    400 if there are no empty grid cells\n
    200 if empty grid cells are in the database and the grid cells
    in json format\n
    '''
    grid_cells = Grid_Cell.get_empty_grid_cells()
    if grid_cells is None:
        return jsonify({'reason':
                        'Empty grid cell do not exist in the database'}), 400

    return jsonify({'reason': 'Empty grid cells exist in the database',
                    'grid_cells':
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200


@grid_cell_bp.route("/findallcellsofgrid", methods=['GET'])
def get_all_cells_in_grid():
    '''
    Returns all grid cells in the database in json format that belong to a grid.\n
    Params:\n
    None\n
    Return:\n
    400 if there are no grid cells belonging to that grid\n
    200 if cells of the specified grid are in the database and
    the grid cells in json format\n
    '''
    grid_cells = Grid_Cell.get_all_cells_in_grid(request.args.get('grid'))
    if grid_cells is None:
      return jsonify({'reason': 
                    'Grid cells in the grid do not exist in the database'}), 400
        
    return jsonify({'reason': 'Grid cells of that grid exist in the database', 
                'grid_cells': 
                list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200

@grid_cell_bp.route("/findblockedcellsofgrid", methods=['GET'])
def get_blocked_cells_in_grid():
    '''
    Returns all grid cells in the database in json format that belong to a grid.\n
    Params:\n
    None\n
    Return:\n
    400 if there are no grid cells belonging to that grid\n
    200 if cells of the specified grid are in the database and 
    the grid cells in json format\n
    '''
    grid_cells = Grid_Cell.get_blocked_cells_in_grid(request.args.get('grid'))
    if grid_cells is None:
        return jsonify({'reason': 
                    'Grid cells in the grid do not exist in the database'}), 400
        
    return jsonify({'reason': 'Grid cells of that grid exist in the database', 
                'grid_cells': 
                list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200                      

@grid_cell_bp.route("/findnonfullwithsameload", methods=['GET'])
def get_non_full_same_load():
    '''
    Returns all non full grid cells in the database in
    json format with the same
    type of grower, almond, handler, shell, and field \n
    Params:\n
    None\n
    Return:\n
    400 if there are no matching non full grid cells\n
    200 if matching non full grid cells are in the database and
    the grid cells in json format\n
    '''
    curr_grower = request.args.get('curr_grower')
    curr_almond = request.args.get('curr_almond')
    curr_field = request.args.get('curr_field')
    curr_handler = request.args.get('curr_handler')
    inshell = request.args.get('inshell')
    grid_cells = Grid_Cell.get_non_full_cells_with_same_load(curr_grower,
                                                            curr_almond,
                                                            curr_field,
                                                            curr_handler,
                                                            inshell)
    if grid_cells is None:
        return jsonify({'reason':
                        'Matching non full grid cell do not exist in the database'}), 400

    return jsonify({'reason': 'Matching non full grid cells exist in the database',
                    'grid_cells':
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200


@grid_cell_bp.route("/findfullwithsameload", methods=['GET'])
def get_full_same_load():
    '''
    Returns all full grid cells in the database in json format
    with the same type of grower, almond, and field \n
    Params:\n
    None\n
    Return:\n
    400 if there are no matching full grid cells\n
    200 if matching full grid cells are in the database and
    the grid cells in json format\n
    '''
    curr_grower = request.args.get('curr_grower')
    curr_almond = request.args.get('curr_almond')
    curr_field = request.args.get('curr_field')
    curr_handler = request.args.get('curr_handler')
    inshell = request.args.get('inshell')
    grid_cells = Grid_Cell.get_full_cells_with_same_load(curr_grower,
                                                        curr_almond,
                                                        curr_field,
                                                        curr_handler,
                                                        inshell)
    if grid_cells is None:
        return jsonify({'reason': 
                        'Matching full grid cell do not exist in the database'}), 400

    return jsonify({'reason': 'Matching full grid cells exist in the database',
                    'grid_cells':
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200

@grid_cell_bp.route("/deletegridcell", methods=["PUT"])
def delete_grid_cell():
    '''
    Deletes the grid cell
    Params:\n
    None:\n
    Return:\n
    400 indicating that the grid cell does not exists
    200 indicating that the grid cell had been deleted and 
    the grid cell in json format
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                        'Grid cell does not exist in the database'}), 400
    grid_cell.delete_grid_cell()
    return jsonify({'reason': 'Grid cell was successfully deleted',
                    'grid_cell': grid_cell.to_json()}), 200

@grid_cell_bp.route("/invalidategridcell", methods=["PUT"])
def invalidate_grid_cell():
    '''
    Invalidates the grid cell
    Params:\n
    None:\n
    Return:\n
    400 indicating that the grid cell does not exists
    200 indicating that the grid cell had been invalidated
    and the grid cell in json format
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                        'Grid cell does not exist in the database'}), 400
    grid_cell.invalidate_grid_cell()
    return jsonify({'reason': 'Grid cell was successfully deleted',
                    'grid_cell': grid_cell.to_json()}), 200

@grid_cell_bp.route('/restoregridcell', methods=['PUT'])
def restore_grid():
    '''
    Deletes a grid in the database based on an id.\n
    Params: None.\n
    Returns:\n
    400 if the grid does not exist or is not deleted\n
    200 if the grid is deleted\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                        'Grid cell does not exist in the database'}), 400
    if grid_cell.is_deleted is False:
        return jsonify({'reason': 'grid cell has not been deleted'}), 400
    grid_cell.restore_grid_cell()
    return jsonify({'reason': 'grid cell restored'}), 200

@grid_cell_bp.route("/getfullness", methods=['GET'])
def get_fullness():
    '''
    Returns the fullness of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its fullness in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    fullness = grid_cell.get_fullness()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'fullness': fullness}), 200

@grid_cell_bp.route("/getgrower", methods=['GET'])
def get_grower():
    '''
    Returns the grower of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its grower in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    grower = grid_cell.get_grower()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'grower': grower}), 200

@grid_cell_bp.route("/getalmond", methods=['GET'])
def get_almond():
    '''
    Returns the almond of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its almond in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    almond = grid_cell.get_almond()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'almond': almond}), 200

@grid_cell_bp.route("/getfield", methods=['GET'])
def get_field():
    '''
    Returns the field of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its field in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    field = grid_cell.get_field()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'field': field}), 200

@grid_cell_bp.route("/getinshell", methods=['GET'])
def get_inshell():
    '''
    Returns the in shell of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its in shell type in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    shell = grid_cell.get_inshell()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'in shell': shell}), 200

@grid_cell_bp.route("/gethandler", methods=['GET'])
def get_handler():
    '''
    Returns the handler of a particular cell queried by id \n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its almond in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.args.get('id'))
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    handler = grid_cell.get_handler()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'curr_handler': handler}), 200

@grid_cell_bp.route("/sethandler", methods=['PUT'])
def set_handler():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its shell type in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    grid_cell.update_handler(request.args.get('curr_handler'))
    handler = grid_cell.get_handler()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'curr_handler': handler}), 200  

@grid_cell_bp.route("/setinshell", methods=['PUT'])
def set_inshell():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its shell type in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching grid cell do not exist in the database'}), 400

    grid_cell.update_inshell(request.json['inshell'])
    shell = grid_cell.get_inshell()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'inshell': shell}), 200  

@grid_cell_bp.route("/setfullness", methods=['PUT'])
def set_fullness():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database grid cell in json
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                        'Matching full grid cell do not exist in the database'}), 400
    fullness = request.json['fullness']
    grid_cell.update_fullness(fullness)
    return jsonify({'reason': 'Matching grid cell exist in the database',
                    'grid_cell': grid_cell.to_json()}), 200

@grid_cell_bp.route("/decrementalgofullness", methods=['PUT'])
def decrement_algo_fullness():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and grid cell in json

    Decrements algo fullness by 1, used for manual override
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 'No matching cell exists in db'}), 400
    grid_cell.update_algo_fullness(grid_cell.algo_fullness-1)
    return jsonify({'reason': 'Matching grid cell exist in the database',
                    'grid_cell': grid_cell.to_json()}), 200

@grid_cell_bp.route("/emptycell", methods=['PUT'])
def empty_cell():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and
    the fullness being 0\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason':
                'Matching full grid cell do not exist in the database'}), 400
    grid_cell.empty_cell()
    return jsonify({'reason':
                'Matching grid cell exist in the database',
                'grid_cell': grid_cell.to_json()}), 200

@grid_cell_bp.route("/setgrower", methods=['PUT'])
def set_grower():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and
    its new grower in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason':
                'Matching full grid cell do not exist in the database'}), 400

    grid_cell.update_grower(request.json['curr_grower'])
    grower = grid_cell.get_grower()
    return jsonify({'reason':
                'Matching grid cell exist in the database', 'grower': grower}), 200

@grid_cell_bp.route("/setalmond", methods=['PUT'])
def set_almond():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its new almond in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching full grid cell do not exist in the database'}), 400

    grid_cell.update_almond(request.json['curr_almond'])
    almond = grid_cell.get_almond()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'almond': almond}), 200

@grid_cell_bp.route("/setfield", methods=['PUT'])
def set_field():
    '''
    Params:\n
    None\n
    Return:\n
    400 if there is no matching grid cell\n
    200 if there is a matching grid cell in the database and 
    its new field in json format\n
    '''
    grid_cell = Grid_Cell.find_grid_cell_by_id(request.json['id'])
    if grid_cell is None:
        return jsonify({'reason': 
                'Matching full grid cell do not exist in the database'}), 400

    grid_cell.update_field(request.json['curr_field'])
    field = grid_cell.get_field()
    return jsonify({'reason': 
                'Matching grid cell exist in the database', 'field': field}), 200

@grid_cell_bp.route("/getcellsinsameblock", methods=['GET'])
def get_cells_within_block():
    '''
    Returns all the grid cells that are in the same block as 
    the given elevator
    Params:\n
    None\n
    Return:\n
    400 if there is no grid cell in the given block\n
    200 if there is grid cells withing that block in the database and 
    the grid cells themselves in json format\n
    '''
    elevator = Elevator.find_elevator_by_id(request.args.get('id'))
    grid_cell = Grid_Cell.find_grid_cell_by_id(elevator.grid_cell)
    block = grid_cell.block
    grid_cells = Grid_Cell.get_empty_cells_in_same_block(block)

    if grid_cells is None:
        return jsonify({'reason': 
                'Grid cells in that block do not exist in the database'}), 400
        
    return jsonify({'reason': 'Grid cells in that block exists in the database', 
                    'grid_cells': 
                    list(map(lambda Grid_Cell: Grid_Cell.to_json(), grid_cells))}), 200
    
    
