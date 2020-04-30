from almoundsbackend.src.setup import db
from typing import Dict, Optional
from enum import Enum

'''
NOTES:
- What is the best way to store language options?
- What is the best way to to store the logged_in information and stuffs
- What is the best way to do roles??

QUERIES:
find_role_for_user
check_password
reset_password
'''

class LangType(Enum):
    english = "english"
    spanish = "spanish"

class User(db.Model):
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
    __tablename__ = 'user'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String, unique=True, nullable=False)
    first_name = db.Column(db.String, nullable=False)
    last_name = db.Column(db.String, nullable=False)
    password = db.Column(db.String, nullable=False)
    language = db.Column(db.Enum(LangType), nullable=False)
    admin = db.Column(db.Boolean, nullable=False, default=False)
    escort = db.Column(db.Boolean, nullable=False, default=False)
    scaler = db.Column(db.Boolean, nullable=False, default=False)
    logged_in = db.Column(db.Boolean, nullable=False, default=False)

    def __repr__(self) -> str:
        return "%s %s: %s" % (self.first_name, self.last_name, self.username)

    def save(self) -> None:
        db.session.commit()
    
    def to_json(self) -> Dict[str,str]:
        ret = {}
        ret['id'] = self.id
        ret['username'] = self.username
        ret['first_name'] = self.first_name
        ret['last_name'] = self.last_name
        ret['password'] = self.password
        ret['lanuage'] = self.lanugage
        ret['admin'] = self.admin
        ret['escort'] = self.escort 
        ret['scaler'] = self.scaler 
        ret['logged_in'] = self.logged_in

    @staticmethod
    def create_user(username: str, first_name: str, last_name: str,
                    password:str, language: str, admin: bool=False, 
                    escort: bool=False, scaler: bool=False,
                    logged_in: bool=False) -> None:
        user = User(username=username, first_name=first_name, last_name=last_name,
                    language=language, admin=admin, escort=escort, scaler=scaler,
                    logged_in=logged_in)
        db.add(user)
        user.save()

    @staticmethod
    def find_user(username: str) -> Optional[User]:
        return User.query.filter_by(username=username).first()

    def get_language_for_user(self):
        return self.language

    def update_user(self, username:str, first_name:str, last_name:str, password: str,
                    language:str, admin:bool, escort:bool, scaler:bool) -> None:
        '''
        Takes information from the frontend and updates the current user??
        '''
        self.username=username
        self.first_name=first_name
        self.last_name=last_name
        self.password=password
        self.language=language
        self.admin=admin
        self.escort=escort
        self.scaler=scaler

        self.save()
    
    def toggle_log(self):
        self.logged_in = not self.logged_in
        self.save()
    
    def reset_password(self, password:str) -> None:
        '''
        Currently unhashed???
        '''
        self.password = password
        self.save()
    
    def check_password(self, password:str) -> bool:
        '''
        need to do hashing things
        '''
        if self.password is password:
            return True
        return False
