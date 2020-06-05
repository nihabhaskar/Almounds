from __future__ import annotations
from src.setup import db
from typing import Dict, Optional, List
from flask_login import UserMixin

'''
NOTES:
- What is the best way to to store the logged_in information?

QUERIES:
- Available users?

TODO:
- Hashing?
'''


class User(UserMixin, db.Model):
    """
    Represents a user in the database with relevant attributes\n
    Fields:\n
    id --> User ID. Unique to every user.\n
    username --> User's username. Unique, primary key.\n
    first_name --> User's first name.\n
    last_name --> User's last name.\n
    role --> User's role in the application.\n
    language --> User's language preference for the application.\n
    @author sravyabalasa
    """
    __tablename__ = 'USER'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String, unique=True, nullable=False)
    first_name = db.Column(db.String, nullable=False)
    last_name = db.Column(db.String, nullable=False)
    password = db.Column(db.String, nullable=False)
    language = db.Column(db.String, nullable=False)
    role = db.Column(db.String, nullable=False)
    logged_in = db.Column(db.Boolean, nullable=False, default=False)
    is_deleted = db.Column(db.Boolean, nullable=False, default=False)

    def __repr__(self) -> str:
        return "%s %s: %s" % (self.first_name, self.last_name, self.username)

    def save(self) -> None:
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        ret = {}
        ret['id'] = self.id
        ret['username'] = self.username
        ret['first_name'] = self.first_name
        ret['last_name'] = self.last_name
        ret['password'] = self.password
        ret['language'] = self.language
        ret['role'] = self.role
        ret['logged_in'] = self.logged_in
        ret['is_deleted'] = self.is_deleted

        return ret

    @staticmethod
    def create_user(username: str, first_name: str, last_name: str,
                    password: str, language: str, role: str) -> None:
        '''
        Creates a user with the corresponding fields in the database\n
        Params:\n
        username --> User's username\n
        first_name --> User's first name\n
        last_name --> User's last name\n
        password --> User's password\n
        language --> User's language\n
        role --> User's role\n
        '''
        user = User(username=username, first_name=first_name,
                    password=password, last_name=last_name, language=language,
                    role=role)
        db.session.add(user)
        user.save()

    @staticmethod
    def find_user_by_username(username: str) -> Optional[User]:
        '''
        Finds a user in the database based on their username\n
        Params:\n
        username --> username of the user we are querying for
        Return:\n
        User object with that username
        '''
        return User.query.filter_by(username=username, 
                                    is_deleted=False).first()

    @staticmethod
    def find_user_by_id(user_id: int) -> Optional[User]:
        '''
        Finds a user in the database based on their id\n
        Params:\n
        user_id --> id of the user we are querying for
        Return:\n
        User object with that user id
        '''
        return User.query.filter_by(id=user_id).first()

    @staticmethod
    def get_all_users() -> List[User]:
        '''
        Returns all users in the database that are NOT deleted\n
        Params:\n
        None\n
        Return:\n
        Returns all users in the database in a list\n
        '''
        return User.query.filter_by(is_deleted=False).all()

    def update_current_user(self, username: str, first_name: str,
                            last_name: str) -> None:
        '''
        User updates their own settings. Takes information from the frontend
        through axios and updates a user's information.\n
        Params:\n
        user_id --> User's id\n
        username --> User's username\n
        first_name --> User's first name\n
        last_name --> User's last name\n
        '''
        self.username = username
        self.first_name = first_name
        self.last_name = last_name
        self.save()

    def update_user(self, username: str, first_name: str,
                    last_name: str, role: str) -> None:
        '''
        Admin can update any user, including role. Takes information from
        the frontend through axios and updates a user's information.\n
        Params:\n
        user_id --> User's id\n
        username --> User's username\n
        first_name --> User's first name\n
        last_name --> User's last name\n
        role --> User's role\n
        '''
        self.username = username
        self.first_name = first_name
        self.last_name = last_name
        self.role = role
        self.save()

    def delete_user(self) -> None:
        '''
        Deletes the user from the database.
        Params:\n
        None
        '''
        self.is_deleted = True
        self.save()

    def update_language(self, language: str) -> None:
        '''
        Sets the user's language with the parameter\n
        Params:\n
        language --> New language for the user
        Return:\n
        None
        '''
        self.language = language
        self.save()

    def update_password(self, password: str) -> None:
        '''
        Resets the user password with the parameter\n
        Params:\n
        password --> New password for user
        Return:\n
        None

        TODO: Hashing passwords?
        '''
        self.password = password
        self.save()

    def check_password(self, password: str) -> bool:
        '''
        Checks if the entered password matches the user's in the database\n
        Params:\n
        password --> User's current password
        Return:\n
        Whether the user's password matches or not

        TODO: Hashing passwords?
        '''
        return self.password == password

    def toggle_log(self) -> None:
        '''
        Toggle's the user's login status to resemble "on_duty"\n
        Params:\n
        None\n
        Return:\n
        None\n
        '''
        self.logged_in = True if False else True
        self.save()
