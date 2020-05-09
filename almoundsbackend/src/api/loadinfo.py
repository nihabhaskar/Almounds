from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.loadinfo import Load_Info
from ..models.user import User

load_bp = Blueprint('load', __name__)
CORS(load_bp, supports_credentials=True)

# TEST
# 1. Call method with valid entries - pass
# 2. Extra values in JSON request   - pass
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

    Load_Info.create_load(license_plate, almond_type, grower, field,
                          huller_ticket)
    return jsonify({'reason': 'Load created'}), 201

# TODO - need to have grid cell table to finish this method
# TEST
# 1. edit a valid existing load - not tested yet
# 2. edit an invalid load       - not tested yet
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
    cell = request.json['cell']
    field = request.json['field']
    huller_ticket = request.json['huller_ticket']
    initial_weight = request.json['initial_weight']
    final_weight = request.json['final_weight']

    user = User.find_user_by_id(request.json['user_id'])
    load = Load_Info.find_load_by_id(request.json['id'])

    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.update_load(license_plate, almond_type, grower, cell, field,
                     huller_ticket, initial_weight, final_weight, user)
    return jsonify({'reason': 'Load successfully updated',
                    'load': load.to_json()}), 200

# TEST
# 1. Enter in valid initial weight - pass
# 2. Enter in invalid load id      - return 400 pass
@load_bp.route("/enterinitweight", methods=["PUT"])
def enter_initial_weight():
    '''
    Updates the load's initial weight in the DB
    Params:\n
    None\n
    Return:\n
    200 indicating that the weight was successfully set
    400 for an error in finding the load
    '''
    load = Load_Info.find_load_by_id(request.json['id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.set_initial_weight(request.json['initial_weight'])
    return jsonify({'reason': 'Inital weight successfully entered'}), 200

# TEST
# 1. Enter in valid initial weight - pass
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
    return jsonify({'reason': 'Final weight successfully entered'}), 200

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
    200 if the laod is in the database along with user in json format\n
    '''
    load = Load_Info.find_load_by_id(request.json['id'])
    if load is not None:
        return jsonify({'reason': 'Load exists and is returned',
                        'load': load.to_json()}), 200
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
    return jsonify({'reason': 'Users do not exist in the database'}), 400

# TEST
# 1. return 200 - pass
@load_bp.route("/getunassignedloads", methods=["GET"])
def get_unassigned_loads():
    '''
    Returns all loads that have not been assigned to a user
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
# # 1. Enter a valid user                       - works but gives 500 error,
#                                               something to do with foreign
#                                               key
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

# TEST
# 1. test on valid load   - pass but gives 500 error?
# 2. toggle again         - pass with 500????
# 3. test on invalid load - pass
@load_bp.route("/toggledroppedoff", methods=["PUT"])
def toggle_dropped_off():
    '''
    Switches the load's is_dropped_off variable
    Params: None
    Return:
    200 for a successful update
    400 for an invalid load
    '''

    load = Load_Info.find_load_by_id(request.json['id'])

    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.toggle_is_dropped_off()
