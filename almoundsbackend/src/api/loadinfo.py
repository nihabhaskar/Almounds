from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.loadinfo import Load_Info
from ..models.user import User
from ..models.gridCell import Grid_Cell
from ..algorithm.algorithm import findGridCell

load_bp = Blueprint('loads', __name__)
CORS(load_bp, supports_credentials=True)

# TEST
# 1. test valid input                         - pass
# 2. invalid input (return 500)               - pass
@load_bp.route("/createload", methods=['POST'])
def create_load():
    '''
    Creates a new load in the database\n
    Params:\n
    None\n
    Return:\n
    400 if some error occurs\n
    200 if the load is successfully created in the database\n
    '''

    license_plate = request.json['license_plate']
    almond_type = request.json['almond_type']
    grower = request.json['grower']
    field = request.json['field']
    huller_ticket = request.json['huller_ticket']
    initial_weight = request.json['initial_weight']
    inshell = request.json['inshell']
    handler = request.json['handler']

    load = Load_Info.create_load(license_plate, almond_type, grower, field,
                                 huller_ticket, initial_weight, 0, inshell,
                                 handler)

    item = findGridCell(load)
    load.set_cell(item)
    return jsonify({'reason': 'Load created',
                    'load': load.to_json(),
                    'grid_cell': item.to_json()}), 200

# TEST
# 1. edit a valid existing load          - pass
# 2. assign invalid user and return 400  - pass
# 3. edit invalid load and return 400    - pass
# 4. invalid cell                        - pass
@load_bp.route("/updateload", methods=["PUT"])
def update_load():
    '''
    Updating the load information\n
    Params:\n
    None\n
    Return:\n
    400 if the load is not found\n
    200 if the load is in the database and is successfully updated\n
    '''

    license_plate = request.json['license_plate']
    almond_type = request.json['almond_type']
    grower = request.json['grower']
    field = request.json['field']
    huller_ticket = request.json['huller_ticket']
    initial_weight = request.json['initial_weight']
    final_weight = request.json['final_weight']
    inshell = request.json['inshell']
    handler = request.json['handler']

    load = Load_Info.find_load_by_id(request.json['load_id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400

    load.delete_load()
    cell = Grid_Cell.find_grid_cell_by_id(request.json['cell_id'])
    cell.update_algo_fullness(cell.algo_fullness - 1)
    updated_load = Load_Info.create_load(license_plate, almond_type, grower,
                                         field, huller_ticket, initial_weight,
                                         final_weight, inshell, handler)
    item = findGridCell(updated_load)
    updated_load.set_cell(item)
    return jsonify({'reason': 'Load successfully updated',
                    'load': updated_load.to_json()}), 200


@load_bp.route("/updateweights", methods=["PUT"])
def update_weights():
    '''
    Updating the load's weight once it has been dropped off.\n
    Only initial weight and final weight are editable.\n
    Params:\n
    None:\n
    Return:\n
    400 if the load is not found\n
    200 if the load is in the database and successfully updated.\n
    '''

    initial_weight = request.json['initial_weight']
    final_weight = request.json['final_weight']

    load = Load_Info.find_load_by_id(request.json['load_id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.update_weights(initial_weight, final_weight)
    return jsonify({'reason': 'Load successfully updated',
                    'load': load.to_json()}), 200


# TEST
# 1. Enter in valid final weight - pass
# 2. Enter in invalid load id      - return 400 pass
@load_bp.route("/enterfinweight", methods=["PUT"])
def enter_final_weight():
    '''
    Updates the load's final weight in the DB
    Params:\n
    None\n
    Return:\n
    200 indicating that the weight was successfully set
    400 for an error in finding the load
    '''
    load = Load_Info.find_load_by_id(request.json['id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.set_final_weight(request.json['final_weight'])
    return jsonify({'reason': 'Final weight successfully entered',
                    'load': load.to_json()}), 200

# TEST
# 1. call on an valid load - pass
# 2. call on invalid load  - pass
@load_bp.route("/getload", methods=["GET"])
def get_load():
    '''
    Returns a specific load in json format\n
    Params:\n
    None\n
    Return:\n
    400 if the load is not in the database\n
    200 if the load is in the database\n
    '''
    load = Load_Info.find_load_by_id(request.args.get('id'))
    if load is not None:
        return jsonify({'reason': 'Load exists and is returned',
                        'load': load.to_json()}), 200
    return jsonify({'reason': 'Load does not exist'}), 400

# TEST
# 1. valid user who is assigned to load             - pass
# 2. valid user not assigned to a load (return 400) - pass
# 3. invalid user (return 400)                      - pass
@load_bp.route("/findloadsbyuser", methods=["GET"])
def find_load_by_user():
    '''
    Finds a load assigned to a specified user
    Params: none
    Return:
    200 if there is a load assigned to this user
    400 if this load does not exist
    '''
    user = User.find_user_by_id(request.args.get('user_id'))
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    loads = Load_Info.find_loads_by_user(user)
    if loads is not None:
        return jsonify({'reason': 'Load exists and is returned',
                        'loads': list(map(lambda load: load.to_json(),
                                      loads))}), 200
    return jsonify({'reason': 'Load does not exist'}), 400


# TEST
# 1. return 200 - pass
@load_bp.route("/getallloads", methods=["GET"])
def get_all_loads():
    '''
    Returns all loads in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there are no loads in the database\n
    200 if loads are in the database along with all loads in json format\n
    '''
    loads = Load_Info.get_all_loads()
    if loads is not None:
        return jsonify({'reason': 'Loads exist in the database',
                        'loads': list(map(lambda load: load.to_json(),
                                      loads))}), 200
    return jsonify({'reason': 'Loads do not exist in the database'}), 400

# TEST
# 1. return 200 - pass
@load_bp.route("/getunassignedloads", methods=["GET"])
def get_unassigned_loads():
    '''
    Returns all loads that have not been assigned to any user
    in json format
    Params: None
    Return:
    400 if there are no unassigned loads
    200 if there are unassigned loads
    '''
    loads = Load_Info.get_unassigned_loads()
    if loads is not None:
        return jsonify({'reason': 'Unassigned loads exist',
                        'loads': list(map(lambda load: load.to_json(),
                                          loads))}), 200
    return jsonify(
           {'reason': 'Unassigned loads do not exist in the database'}), 400

# TEST
# 1. return 200 - pass
@load_bp.route("/getactiveloads", methods=["GET"])
def get_active_loads():
    '''
    Returns all loads that have not been dropped off
    in json format
    Params: None
    Return:
    400 if there are no active loads
    200 if there are active loads
    '''
    loads = Load_Info.get_active_loads()
    if loads is not None:
        return jsonify({'reason': 'Active loads exist',
                        'loads': list(map(lambda load: load.to_json(),
                                          loads))}), 200
    return jsonify(
           {'reason': 'Active loads do not exist in the database'}), 400

# TEST
# 1. return 200 - pass
@load_bp.route("/getassignedloads", methods=["GET"])
def get_assigned_loads():
    '''
    Returns all loads that have not been dropped off
    in json format
    Params: None
    Return:
    400 if there are no active loads
    200 if there are active loads
    '''
    loads = Load_Info.get_assigned_loads()
    if loads is not None:
        return jsonify({'reason': 'Active loads exist',
                        'loads': list(map(lambda load: load.to_json(),
                                          loads))}), 200
    return jsonify(
           {'reason': 'Active loads do not exist in the database'}), 400

# TEST
# 1. return 200 - pass
@load_bp.route("/getloadsmissingfinalweight", methods=["GET"])
def get_loads_missing_final_weight():
    '''
    Returns all loads missing final weight that have been dropped off
    Params: None
    Return:
    400 if there are none
    200 if there are loads that are missing final weight but dropped off
    '''
    loads = Load_Info.get_loads_missing_final_weight()
    if loads is not None:
        return jsonify({'reason': 'Loads missing final weight exist',
                        'loads': list(map(lambda load: load.to_json(),
                                          loads))}), 200
    return jsonify(
           {'reason': 'Loads missing final weight do not exist in the database'}), 400


# TEST
# 1. Enter a valid user and load              - pass
# 2. Enter an invalid user, should return 400 - pass
# 3. Enter an invalid load                    - pass
@load_bp.route("/assignto", methods=["PUT"])
def assign_user():
    '''
    Updates the load's assign_to field with a user
    Params: None
    Return:
    200 indicating that the load was successfully updated
    400 for an error in finding the load or the user
    '''
    load = Load_Info.find_load_by_id(request.json['load_id'])
    user = User.find_user_by_id(request.json['user_id'])

    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    load.set_assigned_to(user)
    return jsonify({'reason': 'Load has been assigned to a user',
                    'load': load.to_json()}), 200

# TEST
# 1. valid load and valid cell (return 200) - pass
# 2. invalid cell (return 400)              - pass
@load_bp.route("/setcell", methods=["PUT"])
def set_cell():
    '''
    Updates load's cell field to specified gridcell
    Params: None
    Return:
    200 indicating that the load was successfully updated
    400 for an error in finding the load or cell
    '''
    load = Load_Info.find_load_by_id(request.json['load_id'])
    cell = Grid_Cell.find_grid_cell_by_id(request.json['cell_id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    if cell is None:
        return jsonify({'reason': 'Cell does not exist'}), 400
    load.set_cell(cell)
    return jsonify({'reason': 'Load has been assigned to a cell',
                    'load': load.to_json(),
                    'cell': cell.to_json()}), 200

# TEST
# 1. valid load - pass
@load_bp.route("/confirmdropoff", methods=["PUT"])
def confirm_drop_off():
    '''
    Changes is_dropped_off field to true
    Params: None
    Return:
    200 for a successful update
    400 for an invalid load
    '''
    load = Load_Info.find_load_by_id(request.json['id'])
    grid_cell = Grid_Cell.find_grid_cell_by_id(load.cell)

    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.set_dropped_off(True)
    load.unassign_user()
    return jsonify({'reason': 'Drop off confirmed',
                    'load': load.to_json(),
                    'grid_cell': grid_cell.to_json()}), 200

# TEST
# 1. valid load - pass
@load_bp.route("/canceldropoff", methods=["PUT"])
def cancel_drop_off():
    '''
    Changes load's is_dropped_off field to false
    Params: None
    Return:
    200 for a successful update
    400 for an invalid load
    '''
    load = Load_Info.find_load_by_id(request.json['id'])

    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.set_dropped_off(False)
    load.unassign_user()
    return jsonify({'reason': 'Drop off confirmed',
                    'load': load.to_json()}), 200
