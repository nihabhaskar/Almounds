from flask_cors import CORS
from flask import Blueprint, request, jsonify
from flask_login import login_required, login_user, logout_user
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
	return ({'reason': 'User logged in'}), 200

@user_bp.route("/logout")
@login_required
def logout():
	logout_user()
	return ({'reason': 'User logged out'}), 200