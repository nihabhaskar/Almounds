from flask_cors import CORS
from flask import Blueprint, request, jsonify
from flask_login import current_user, login_required, login_user, logout_user
from almoundsbackend.src.models.user import User

#need to register this blueprint
user_bp = Blueprint('user', __name__)
CORS(user_bp, supports_credentials=True)

@user_bp.route('/login', methods=['POST'])
def login():
	username = request.json['username'] if 'username' in request.json else None
	password = request.json['password'] if 'password' in request.password else None

	user = User.find_user(username)

	if user is None:
		return({'reason': 'User/Password do not match'}), 400
	elif user.check_password(password):
		return({'reason': 'User/Password do not match'}), 400 

	login_user(user)
	user.toggle_log()
	return jsonify({'reason': 'User logged in'}), 200

@user_bp.route("/logout", methods=['POST'])
@login_required
def logout():
	user = current_user()
	user.toggle_log()
	logout_user()
	return jsonify({'reason': 'User logged out'}), 201

@user_bp.route("/createuser", methods=['POST'])
@login_required
def create_user():
	username = request.json['username']
	first_name = request.json['first_name']
	last_name = request.json['last_name']
	password = request.json['password']
	language = request.json['language']
	admin = request.admin['admin']
	escort = request.escort['escort']
	scaler = request.scaler['scaler']

	user = User.find_user(username)
	if user is None:
		User.create_user(username, first_name, last_name, password, language, admin,
						escort, scaler)
		return jsonify({'reason': 'User is created'}), 201
	return jsonify({'reason': 'User already exists'}), 301

@user_bp.route("/updateuser", methods=["PUT"])
@login_required
def update_user():
	username = request.json['username']
	first_name = request.json['first_name']
	last_name = request.json['last_name']
	password = request.json['password']
	language = request.json['language']
	admin = request.admin['admin']
	escort = request.escort['escort']
	scaler = request.scaler['scaler']

	user = User.find_user(username)
	if user is None:
		return jsonify({'reason': 'User does not exist'}), 400
	user.update_user(username, first_name, last_name, password, language,
					 admin, escort, scaler)
	return jsonify({'reason': 'User successfully updated'}), 200

#can use this for the language preference as well
@user_bp.route("/getuser", methods=["GET"])
@login_required
def get_user():
	user = current_user()
	if user is not None:
		return jsonify({'reason': 'User exists and is returned',
						'result': user.to_json()}), 200
	return jsonify({'reason': 'User does not exist'}), 400
	