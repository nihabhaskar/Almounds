from __future__ import annotations
from src.setup import db
from typing import Dict, Optional, List


class Elevator(db.Model):
    """
    Represents an elevator in the database with relevant attributes\n
    Fields:\n
    id --> Elevator ID. Unique to every elevator.\n
    grid_cell --> Elevator's current location in the grid\n
    is_available --> Elevator's availability status\n
    @author ericnguyen
    """

    __tablename__ = 'ELEVATOR'
    id = db.Column(db.Integer, primary_key=True)
    grid_cell = db.Column(db.Integer, unique=True, nullable=False)
    is_available = db.Column(db.Boolean, nullable=False, default=True)
    is_deleted = db.Column(db.Boolean, nullable=False, default=False)

    def __lt__(self, other):
        return self.id < other.id

    def __repr__(self) -> str:
        return "Elevator ID: %s, Location: %s, Availability: %s" % (self.id, self.grid_cell, self.is_available)

    def save(self) -> None:
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        ret = {}
        ret['id'] = self.id
        ret['grid_cell'] = self.grid_cell
        ret['is_available'] = self.is_available
        ret['is_deleted'] = self.is_deleted
        return ret

    @staticmethod
    def find_elevator_by_id(id: int) -> Optional[Elevator]:
        '''
        Finds an elevator in the database based on its id.\n
        Params:\n
        id --> The id of a specific elevator\n
        Returns:\n
        Returns an elevator with the corresponding id\n
        '''
        return Elevator.query.filter_by(id=id).first()

    @staticmethod
    def find_elevator_by_cell(grid_cell: int) -> Optional[Elevator]:
        '''
        Finds an elevator in the database based on its location.\n
        Params:\n
        grid_cell --> The grid_cell that contains the potential elevator\n
        Returns:\n
        Returns an elevator with the corresponding grid cell location\n
        '''

        return Elevator.query.filter_by(grid_cell=grid_cell).first()

    @staticmethod
    def add_elevator(grid_cell: int, is_available: bool) -> None:
        '''
        Adds an elevator to the database with the corresponding information.\n
        Params:\n
        grid_cell --> The grid_cell where the new elevator is located\n
        is_available --> Determines whether the new elvator is in use\n
        Return:\n
        None\n
        '''
        elevator = Elevator(grid_cell=grid_cell, is_available=is_available)
        db.session.add(elevator)
        elevator.save()

    @staticmethod
    def find_all_available_elevators() -> List[Elevator]:
        '''
        Finds all the elevators that are not in use and NOT deleted.\n
        Params:\n
        None\n
        Return:
        Returns a list of all the available elevators. 
        '''
        return Elevator.query.filter_by(is_available=True, is_deleted=False).all()

    @staticmethod
    def find_all_elevators() -> List[Elevator]:
        '''
        Finds all the elevators that are NOT deleted.\n
        Params:\n
        None\n
        Return:
        Returns a list of all the elevators.
        '''
        return Elevator.query.filter_by(is_deleted=False).all()

    @staticmethod
    def find_created_elevators() -> List[Elevator]:
        '''
        Finds all the elevators that are NOT deleted.\n
        Params:\n
        None\n
        Return:
        Returns a list of all the elevators.
        '''
        return Elevator.query.all()

    def update_elevator_availability(self, is_available: bool) -> None:
        '''
	    Makes an elevator in the database available based on its location.\n
        Params:\n
        is_avaliable --> The new availability of the elevator
        Returns:\n
        None\n
        '''
        self.is_available = is_available
        self.save()

    def get_elevator_availability(self) -> None:
        '''
	    Makes an elevator in the database unavailable based on its location.\n
        Params:\n
        None\n
        Returns:\n
        Returns whether elevator is available
        '''
        return self.is_available

    def move_elevator(self, new_grid_cell) -> None:
        '''
        Changes an elevator's location in the database.\n
        Params:\n
        new_grid_cell --> The new grid cell location of a specific elevator\n
        Return:\n
        None
        '''
        self.grid_cell = new_grid_cell
        self.save()

    def delete_elevator(self) -> None:
        '''
        Deletes an elevator from the db\n
        Params:\n
        None
        Return:\n
        None
        '''
        self.is_deleted = True
        self.save()
