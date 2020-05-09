from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.loadinfo import Load_Info

load_bp = Blueprint('load', __name__)
CORS(load_bp, supports_credentials=True)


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

    load = Load_Info.find_load_by_id(request.json['id'])
    if load is None:
        return jsonify({'reason': 'Load does not exist'}), 400
    load.update_load(license_plate, almond_type, grower, cell, field,
                     huller_ticket, initial_weight, final_weight)
    return jsonify({'reason': 'Load successfully updated',
                    'load': load.to_json()}), 200


@load_bp.route("/enterinitweight", methods=["POST"])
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


@load_bp.route("/enterfinweight", methods=["POST"])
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
    load.set_initial_weight(request.json['final_weight'])
    return jsonify({'reason': 'Final weight successfully entered'}), 200
