from flask_cors import CORS
from flask import Blueprint, request, jsonify
from ..models.elevator import Elevator

elevator_bp = Blueprint('elevator', __name__)
CORS(elevator_bp, supports_credentials=True)


@elevator_bp.route("/findelevatorbyid", methods=['GET'])
def get_elevator_by_id():
    '''
    Returns an elevators in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there is no matching elevator in the database\n
    200 if elevator is found in the database and the elevator in json format\n
    '''
    elevator = Elevator.find_elevator_by_id(request.args.get('id'))
    if elevator is not None:
        return jsonify({'reason': 'elevator exists in the database',
                        'elevators': elevator.to_json()}), 200
    return jsonify({'reason': 'Elevator does not exist in the database'}), 400


@elevator_bp.route("/addelevator", methods=['POST'])
def create_elevator():
    '''
    Creates a new elevator in the database\n
    Params:\n
    None\n
    Return:\n
    200 if the elevator is successfully created in the database\n
    '''
    grid_cell = request.json['grid_cell']
    is_available = request.json['is_available']

    Elevator.add_elevator(grid_cell, is_available)
    return jsonify({'reason': 'Elevator is created'}), 201


@elevator_bp.route("/getavailableelevators", methods=['GET'])
def get_available_elevators():
    '''
    Returns all available elevators in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there are no available elevators in the database\n
    200 if avaliable elevators are in the database and the elevators in json format\n
    '''
    elevators = Elevator.find_all_available_elevators()
    if elevators is not None:
        return jsonify({'reason': 'elevators exist in the database',
                        'elevators': list(map(lambda elevator: elevator.to_json(), elevators))}), 200
    return jsonify({'reason': 'Elevators do not exist in the database'}), 400

@elevator_bp.route("/getelevators", methods=['GET'])
def get_elevators():
    '''
    Returns all elevators in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there are no elevators in the database\n
    200 if elevators are in the database and the elevators are in json format\n
    '''
    elevators = Elevator.find_all_elevators()
    if elevators is not None:
        return jsonify({'reason': 'elevators exist in the database',
                        'elevators': list(map(lambda elevator: elevator.to_json(), elevators))}), 200
    return jsonify({'reason': 'Elevators do not exist in the database'}), 400

@elevator_bp.route("/getcreatedelevators", methods=['GET'])
def get_created_elevators():
    '''
    Returns all elevators in the database in json format\n
    Params:\n
    None\n
    Return:\n
    400 if there are no elevators in the database\n
    200 if elevators are in the database and the elevators are in json format\n
    '''
    elevators = Elevator.find_created_elevators()
    if elevators is not None:
        return jsonify({'reason': 'elevators exist in the database',
                        'elevators': list(map(lambda elevator: elevator.to_json(), elevators))}), 200
    return jsonify({'reason': 'Elevators do not exist in the database'}), 400

@elevator_bp.route("/getelevatoravailability", methods=['GET'])
def get_elevator_availability():
    '''
    Returns the availability of an elevator in json format\n
    Params:\n
    None\n
    Return:\n
    400 if elevators is not available\n
    200 if elevator is availabe\n
    '''
    elevator = Elevator.find_elevator_by_id(request.args.get('id'))
    if elevator.get_elevator_availability():
        return jsonify({'reason': 'Elevator is available'}), 200
    return jsonify({'reason': 'Elevator is not available'}), 400


@elevator_bp.route("/moveelevator", methods=["PUT"])
def move_elevator():
    '''
    Updates the elevator's grid cell location
    Params:\n
    None:\n
    Return:\n
    400 indicating that the elevator does not exists
    200 indicating that the elevator has been moved and the elevator in json format
    '''
    elevator = Elevator.find_elevator_by_id(request.json['id'])
    if elevator is None:
        return jsonify({'reason': 'Elevator does not exist in the database'}), 400
    elevator.move_elevator(request.json['grid_cell'])
    return jsonify({'reason': 'Elevator was successfully moved',
                    'elevator': elevator.to_json()}), 200


@elevator_bp.route("/updateavailability", methods=["PUT"])
def update_elevator_availability():
    '''
    Updates the elevator's grid cell location\n
    Params:\n
    None:\n
    Return:\n
    400 indicating that the elevator does not exists
    200 indicating that the elevator's availability has been changed and the
    elevator in json format
    '''
    elevator = Elevator.find_elevator_by_id(request.json['id'])
    if elevator is None:
        return jsonify({'reason': 'Elevator does not exist in the database'}), 400
    elevator.update_elevator_availability(request.json['is_available'])
    return jsonify({'reason': 'Elevators avaliability was successfully updated',
                    'elevator': elevator.to_json()}), 200


@elevator_bp.route("/deleteelevator", methods=["POST"])
def delete_elevator():
    '''
    Deletes the elevator from the database\n
    Params:\n
    None:\n
    Return:\n
    400 indicating that the elevator does not exist.\n
    200 indicating that the elevator was successfully deleted from the database.\n
    '''
    elevator = Elevator.find_elevator_by_id(request.json['id'])
    if elevator is not None:
        elevator.delete_elevator()
        return jsonify({'reason': 'Elevator is deleted from the database'}), 200
    return jsonify({'reason': 'Elevator does not exist in the database'}), 400