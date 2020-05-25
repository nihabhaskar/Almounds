from flask_cors import CORS
from flask import Blueprint, request, jsonify
from flask_login import login_user, logout_user
from ..models.user import User
from ..utils.mailer import email_admin

user_bp = Blueprint('user', __name__)
CORS(user_bp, supports_credentials=True)

'''
TESTS COMPLETED:

- Login  --> Does exist
- Login  --> Doesn't exist
- Login  --> Does exist but passwords don't match
- Create a new user --> Does not exist
- Create a new user --> Does exist
- Update a user --> Does exist
- Update a user --> Does not exist
- Upddate current user --> Does exist
- Update current user --> Does not exist
- Check password --> Does exist, matches
- Check password --> Does exist, no match
- Update password --> Works!!
- Update language --> Works!!
- Get Role --> Works!!
- Get User --> Does exist
- Get user --> Doesn't exist
- Get all Users --> Does exist
- Get all Users --> Doesn't exist
'''
# LOGIN AND AUTHENTICATION


@user_bp.route('/login', methods=['POST'])
def login():
    '''
    Logs the user into the appplication if username and password
    entered are those in the database\n
    Params:\n
    None\n
    Return:\n
    400 if the user is not in the database or password is incorrect\n
    200 and the user in json format if the user is in the database\n
    '''
    password = request.json['password'] if 'password' in request.json else None
    username = request.json['username'] if 'username' in request.json else None
    user = User.find_user_by_username(username)
    if user is None:
        return({'reason': 'User information is incorrect'}), 400
    elif user.check_password(password) is False or user.is_deleted is True:
        return({'reason': 'User information is incorrect'}), 400

    login_user(user)
    user.toggle_log()
    return jsonify({'reason': 'User logged in',
                    'user': user.to_json()}), 200


@user_bp.route("/logout", methods=['POST'])
def logout():
    '''
    Logs the user out of the application\n
    Params:\n
    None\n
    Return:\n
    200 when the user is successfully logged out of the application\n
    '''
    user = User.find_user_by_id(request.json['id'])
    user.toggle_log()
    logout_user()
    return jsonify({'reason': 'User logged out'}), 201

# ADMIN EDITING USERS


@user_bp.route("/createuser", methods=['POST'])
def create_user():
    '''
    Creates a new user in the database\n
    Params:\n
    None\n
    Return:\n
    400 if the user already exists in the database\n
    200 if the user is successfully created in the database\n
    '''
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']
    password = request.json['password']
    language = request.json['language']
    role = request.json['role']

    user = User.find_user_by_username(username)
    if user is None:
        User.create_user(username, first_name, last_name, password,
                         language, role)
        return jsonify({'reason': 'User is created'}), 201
    return jsonify({'reason': 'User already exists'}), 301


@user_bp.route("/updateuser", methods=["PUT"])
def update_user():
    '''
    Updating the user settings, but by another user/admin (Edit User)\n
    Params:\n
    None\n
    Return:\n
    400 if the user is not in the database\n
    200 if the user is in the database, successfully updated, along
    with the user in json format\n
    '''
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']
    role = request.json['role']

    user = User.find_user_by_id(request.json['id'])
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    user.update_user(username, first_name, last_name, role)
    return jsonify({'reason': 'User successfully updated',
                    'user': user.to_json()}), 200

# EDITING USER SETTINGS


@user_bp.route("/updatecurrentuser", methods=["PUT"])
def update_current_user():
    '''
    Updates the user currently using the application (User Settings)\n
    Params:\n
    None\n
    Return:\n
    400 if the user is not in the database\n
    200 if the user is in the database, successfully updated, along
    with the user in json format\n
    '''
    username = request.json['username']
    first_name = request.json['first_name']
    last_name = request.json['last_name']

    user = User.find_user_by_id(request.json['id'])
    if user is None:
        return jsonify({'reason': 'User does not exist'}), 400
    user.update_current_user(username, first_name, last_name)
    return jsonify({'reason': 'User successfully updated',
                    'user': user.to_json()}), 200


@user_bp.route("/checkpassword", methods=["GET"])
def check_password():
    '''
    Checks if the user's password is same as the one in DB (Editing password
    in User Settings)\n
    Params:\n
    None\n
    Return:\n
    400 if the password does not match\n
    200 if the password matches\n
    '''
    user = User.find_user_by_id(request.args.get('id'))
    if user.check_password(request.args.get('password')):
        return jsonify({'reason': 'Password matches'}), 200
    return jsonify({'reason': 'Password does not match'}), 400


@user_bp.route("/updatepassword", methods=["PUT"])
def update_password():
    '''
    Updates the user's password in the DB (Editing password by user/admin)\n
    Params:\n
    None\n
    Return:\n
    200 indicating that the user's password is reset and user in json format
    '''
    user = User.find_user_by_id(request.json['id'])
    user.update_password(request.json['password'])
    return jsonify({'reason': 'Password was successfully reset',
                    'user': user.to_json()}), 200


@user_bp.route("/forgotpassword", methods=["POST"])
def forgot_password():
    '''
    Sends all admins an email with user's password if the user forgot it\n
    Params:\n
    None\n
    Return:\n
    200 indicating that the user exists and email was sent\n
    400 indicating that the user does not exist
    '''
    user = User.find_user_by_username(request.json['username'])
    if user is not None:
        email_admin(user)
        return jsonify({'reason': 'Password was sent to admin'}), 200
    return jsonify({'reason': 'User does not exist'}), 400


@user_bp.route("/updatelanguage", methods=["PUT"])
def update_language():
    '''
    Updates the user's language in the DB (Editing language by user/admin)
    Params:\n
    None:\n
    Return:\n
    200 indicating that the user's language is reset and user in json format
    '''
    user = User.find_user_by_id(request.json['id'])
    user.update_language(request.json['language'])
    return jsonify({'reason': 'Language was successfuly reset',
                    'user': user.to_json()}), 200

# GET METHODS


@user_bp.route("/getuser", methods=["GET"])
def get_user():
    '''
    Returns a specific user in json format\n
    Params:\n
    None\n
    Return:\n
    400 if the user is not in the database\n
    200 if the user is in the database along with user in json format\n
    '''
    user = User.find_user_by_id(request.json['id'])
    if user is not None:
        return jsonify({'reason': 'User exists and is returned',
                        'user': user.to_json()}), 200
    return jsonify({'reason': 'User does not exist'}), 400


@user_bp.route("/getuserbyusername", methods=["GET"])
# @login_required
def get_user_by_username():
    '''
    Returns a specific user in json format based on passed in username\n
    Params:\n
    None\n
    Return:\n
    400 if the user is not in the database\n
    200 if the user is in the database along with user in json format\n
    '''
    name = request.args.get('username')
    user = User.find_user_by_username(name)
    if user is not None:
        return jsonify({'reason': 'Username exists and user is returned',
                        'user': user.to_json()}), 200
    return jsonify({'reason': 'Username does not exist'}), 400


@user_bp.route("/getallusers", methods=["GET"])
def get_all_users():
    '''
    Returns all users in the database in json format (User Dropdown)\n
    Params:\n
    None\n
    Return:\n
    400 if there are no users in the database\n
    200 if users are in the database along with all users in json format\n
    '''
    users = User.get_all_users()
    if users is not None:
        return jsonify({'reason': 'Users exist in the database',
                        'users': list(map(lambda user: user.to_json(), users))}), 200
    return jsonify({'reason': 'Users do not exist in the database'}), 400


# DELETING USER
@user_bp.route("/deleteuser", methods=["POST"])
def delete_user():
    '''
    Deletes user from the database
    Params: \n
    id --> User ID\n
    Return:\n
    400 if the user is not in the database\n
    200 if the user is successfully deleted from the database\n
    '''
    user = User.find_user_by_id(request.json['id'])
    if user is not None:
        user.delete_user()
        return jsonify({'reason': 'User is deleted from the database'}), 200
    return jsonify({'reason': 'User does not exist in the database'}), 400
