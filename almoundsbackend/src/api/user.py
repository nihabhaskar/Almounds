from flask_cors import CORS
from flask import Blueprint, request, jsonify
from flask_login import current_user, login_required, login_user, logout_user
from ..models.user import User

user_bp = Blueprint('user', __name__)
CORS(user_bp, supports_credentials=True)


@user_bp.route('/login', methods=['POST'])
def login():
    password = request.json['password'] if 'password' in request.json else None
    username = request.json['username'] if 'username' in request.json else None

    user = User.find_user_by_username(username)
    if user is None:
        return({'reason': 'User information is incorrect'}), 400
    elif user.check_password(password) is False:
        return({'reason': 'User information is incorrect'}), 400

    login_user(user)
    user.toggle_log()
    return jsonify({'reason': 'User logged in',
                    'user': user.to_json()}), 200


@user_bp.route("/logout", methods=['POST'])
# @login_required
def logout():
    user = User.find_user_by_id(request.json['id'])
    user.toggle_log()
    logout_user()
    return jsonify({'reason': 'User logged out'}), 201


@user_bp.route("/createuser", methods=['POST'])
# @login_required
def create_user():
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']
    password = request.json['password']
    language = request.json['language']
    admin = request.json['admin']
    escort = request.json['escort']
    scaler = request.json['scaler']

    user = User.find_user_by_username(username)
    if user is None:
        User.create_user(username, first_name, last_name, password,
                         language, admin, escort, scaler)
        return jsonify({'reason': 'User is created'}), 201
    return jsonify({'reason': 'User already exists'}), 301


@user_bp.route("/updatecurrentuser", methods=["PUT"])
# @login_required
def update_current_user():
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']
    language = request.json['language']
    admin = request.json['admin']
    escort = request.json['escort']
    scaler = request.json['scaler']

    user = User.find_user_by_id(request.json['id'])
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    user.update_current_user(username, first_name, last_name,
                             language, admin, escort, scaler)
    return jsonify({'reason': 'User successfully updated'}), 200


@user_bp.route("/updateuser", methods=["PUT"])
# @login_required
def update_user():
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']
    password = request.json['password']
    language = request.json['language']
    admin = request.json['admin']
    escort = request.json['escort']
    scaler = request.json['scaler']

    user = User.find_user_by_id(request.json['id'])
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    user.update_user(username, first_name, last_name, password, language,
                     admin, escort, scaler)
    return jsonify({'reason': 'User successfully updated'}), 200


@user_bp.route("/getuser", methods=["GET"])
# @login_required
def get_user():
    user = User.find_user_by_id(request.json['id'])
    if user is not None:
        return jsonify({'reason': 'User exists and is returned',
                        'user': user.to_json()}), 200
    return jsonify({'reason': 'User does not exist'}), 400


@user_bp.route("/checkpassword", methods=["GET"])
# @login_required
def check_password():
    user = User.find_user_by_id(request.json['id'])
    if user.check_password(request.json['password']):
        return jsonify({'reason': 'Password matches'}), 200
    return jsonify({'reason': 'Password does not match'}), 400


@user_bp.route("/resetpassword", methods=["POST"])
# @login_required
def reset_password():
    user = User.find_user_by_id(request.json['id'])
    user.reset_password(request.json['password'])
    return jsonify({'reason': 'Password was successfully reset'}), 200


@user_bp.route("/getrole", methods=["GET"])
# @login_required
def get_role():
    user = User.find_user_by_id(request.json['id'])
    role = user.get_role()
    return jsonify({'reason': 'Role of user was found',
                    'role': role}), 200

# finding all the users
# emailer? shelly

'''
TRACKING TESTS:

- Login  --> Does exist
- Login  --> Doesn't exist
- Login  --> Does exist but passwords don't match
- Create a new user --> Does not exist
- Create a new user --> Does exist
'''