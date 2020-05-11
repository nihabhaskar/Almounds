from __future__ import annotations
from src.setup import db
from typing import List


class Admin(db.Model):
    """
    Represents database table that holds emails of all admins
    Fields: \n
    id --> Admin ID. Unique to every user.\n
    email --> Email of the admin.\n
    @author sravyabalasa
    """
    __tablename__ = 'ADMIN'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String, nullable=False)

    def get_all_admins() -> List[Admin]:
        '''
        Returns all admin emails in the database\n
        Params:\n
        None\n
        Return:\n
        Returns all admins in the database in a list
        '''
        return Admin.query.all()
