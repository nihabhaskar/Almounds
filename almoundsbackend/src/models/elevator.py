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

    __tablename__ = 'elevator'
    id = db.Column(db.Integer, primary_key=True)
    grid_cell = db.Column(db.Integer, unique=True, nullable=False)
    is_available = db.Column(db.Boolean, nullable=False, default=True)

    def __repr__(self) -> str:
        return "Elevator ID: %s, Location: %s, Availability: %s" % 
               (self.id, self.grid_cell, self.username)
    
    def save(self) -> None:
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        ret = {}
        ret['id'] = self.id
        ret['grid_cell'] = self.grid_cell
        ret['is_available'] = self.is_available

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
    def add_elevator(grid_cell: str, is_available: bool) -> None:
        '''
	Adds an elevator to the database with the corresponding information.\n
        Params:\n
        grid_cell --> The grid_cell where the new elevator is located\n
        is_available --> Determines whether the new elvator is in use\n
        '''
	elevator = Elevator(grid_cell=grid_cell, is_available=is_available)
        db.add(elevator)
        elevator.save()

    @staticmethod
    def make_elevator_avaliable_by_id(id: int) -> None
        '''
	Makes an elevator in the database avaliable based on its id.\n
        Params:\n
        id --> The id of a specific elevator\n
        '''
        elevator = find_elevator_by_id(id)
        elevator.is_available = True
        elevator.save()

    @staticmethod
    def make_elevator_unavaliable_by_id(id: int) -> None
        '''
	Makes an elevator in the database unavaliable based on its id.\n
        Params:\n
        id --> The id of a specific elevator\n
        '''
        elevator = find_elevator_by_id(id)
        elevator.is_available = False
        elevator.save()

    @staticmethod
    def make_elevator_avaliable_by_cell(grid_cell: int) -> None
        '''
	Makes an elevator in the database avaliable based on its location.\n
        Params:\n
        grid_cell --> The grid cell location of a specific elevator\n
        '''
        elevator = find_elevator_by_cell(grid_cell)
        elevator.is_available = True
        elevator.save()

    @staticmethod
    def make_elevator_unavaliable_by_cell(grid_cell: int) -> None
        '''
	Makes an elevator in the database unavaliable based on its location.\n
        Params:\n
        grid_cell --> The grid cell location of a specific elevator\n
        '''
        elevator = find_elevator_by_cell(grid_cell)
        elevator.is_available = False
        elevator.save()

    @staticmethod
    def move_elevator(old_grid_cell: int, new_grid_cell) -> None
        '''
	Changes an elevator's location in the database.\n
        Params:\n
        old_grid_cell --> The current grid cell location of a specific elevator\n
        new_grid_cell --> The new grid cell location of a specific elevator\n
        '''
        elevator = find_elevator_by_cell(old_grid_cell)
        elevator.grid_cell = new_grid_cell
        elevator.save()

