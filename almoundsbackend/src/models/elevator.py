from src.setup import db
from typing import Dict, Optional


class Elevator(db.Model):
    """
    Represents an elevator in the database with relevant attributes\n
    Fields:\n
    id --> Elevator ID. Unique to every elevator.\n
    grid_cell --> Elevator's current location in the grid
    is_available --> Elevator's availability status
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

    @staticmethod
    def find_elevator_by_id(id: int) -> None:
        return Elevator.query.filter_by(id=id).first()
    
    @staticmethod
    def find_elevator_by_cell(grid_cell: int) -> None:
        return Elevator.query.filter_by(grid_cell=grid_cell).first()

    @staticmethod
    def add_elevator(grid_cell: str, is_available: bool) -> None:
	elevator = Elevator(grid_cell=grid_cell, is_available=is_available)
        db.add(elevator)
        elevator.save()

    @staticmethod
    def make_elevator_avaliable_by_id(id: int) -> None
        elevator = find_elevator_by_id(id)
        elevator.is_available = True
        elevator.save()

    @staticmethod
    def make_elevator_unavaliable_by_id(id: int) -> None
        elevator = find_elevator_by_id(id)
        elevator.is_available = False
        elevator.save()

    @staticmethod
    def make_elevator_avaliable_by_cell(grid_cell: int) -> None
        elevator = find_elevator_by_cell(grid_cell)
        elevator.is_available = True
        elevator.save()

    @staticmethod
    def make_elevator_unavaliable_by_cell(grid_cell: int) -> None
        elevator = find_elevator_by_cell(grid_cell)
        elevator.is_available = False
        elevator.save()
