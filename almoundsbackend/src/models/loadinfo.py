from __future__ import annotations
from src.setup import db
from datetime import datetime, timezone
from typing import Dict, Optional, List
import json
from pytz import timezone as tzone

from .user import User
from .gridCell import Grid_Cell


class Load_Info(db.Model):
    """
    Represents a load of almonds.
    Fields:
    id --> unique identifier of a load
    grower --> grower name
    almond_type --> type of almond
    field --> back or front field
    handler --> contractor for almonds
    inshell --> whether or not the almonds have been shelled
    initial_weight --> weight of truck with almonds
    final_weight --> weight of truck without almonds
    total_weight --> weight of the almonds
    date_entered --> date that load came in
    license_plate --> plate number of a truck
    huller_ticket --> ticket ID
    is_dropped_off --> whether or not the load has been dropped at a stockpile
    assigned_to --> a user that the load is assigned to
    cell --> cell that this load gets dropped in
    @author s3yao
    """

    __tablename__ = 'LOAD_INFO'
    id = db.Column(db.Integer, primary_key=True, nullable=False)
    grower = db.Column(db.String, nullable=False)
    almond_type = db.Column(db.String, nullable=False)
    field = db.Column(db.String, nullable=False)
    handler = db.Column(db.String, nullable=False)
    inshell = db.Column(db.Boolean, nullable=False, default=False)
    initial_weight = db.Column(db.Float, nullable=False)
    final_weight = db.Column(db.Float, nullable=False)
    total_weight = db.Column(db.Float, nullable=False)
    date_entered = db.Column(db.String, nullable=False)
    license_plate = db.Column(db.String, nullable=False)
    huller_ticket = db.Column(db.String, nullable=False)
    is_dropped_off = db.Column(db.Boolean, nullable=False, default=False)
    assigned_to = db.Column(db.Integer, db.ForeignKey(User.id),
                            nullable=True)
    cell = db.Column(db.Integer, db.ForeignKey(Grid_Cell.id),
                     nullable=True)

    def save(self):
        """
        Save the changes made to the object into the database.\n
        """
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        '''
        Function that takes a load_info object and returns it in dictionary.\n
        Params: none\n
        Returns: Dictionary of the load info
        '''
        ret = {}
        ret['loadinfo_id'] = self.id
        ret['license_plate'] = self.license_plate
        ret['date_entered'] = json.dumps(self.date_entered, indent=4,
                                         sort_keys=True, default=str)
        ret['almond_type'] = self.almond_type
        ret['grower'] = self.grower
        ret['cell'] = self.cell
        ret['field'] = self.field
        ret['handler'] = self.handler
        ret['inshell'] = self.inshell
        ret['huller_ticket'] = self.huller_ticket
        ret['initial_weight'] = self.initial_weight
        ret['final_weight'] = self.final_weight
        ret['total_weight'] = self.total_weight
        ret['assigned_to'] = self.assigned_to
        ret['is_dropped_off'] = self.is_dropped_off
        return ret

    @staticmethod
    def create_load(license_plate: str, almond_type: str, grower: str,
                    field: str, huller_ticket: str,
                    initial_weight: str, inshell: bool, handler: str) -> Load_Info:
        '''
        Function that sets the license plate, almond type, grower and huller
        ticket.
        Params:
        license_plate --> license plate for this truck
        almond_type --> almond type that this truck is delivering
        grower --> grower that the truck is delivering for
        field --> back or front field
        huller_ticket --> ticket id from the weigh station
        initial_weight --> weight of truck with almonds
        inshell --> whether or not the almonds are in the shell
        handler --> name of handler
        Returns: Nothing
        '''
        PST = tzone('US/Pacific')
        utc_dt = datetime.now(timezone.utc)
        load = Load_Info(grower=grower, almond_type=almond_type, field=field,
                         handler=handler,
                         initial_weight=initial_weight, final_weight=0,
                         total_weight=0, inshell=inshell,
                         date_entered=utc_dt.astimezone(PST).isoformat(),
                         license_plate=license_plate,
                         huller_ticket=huller_ticket, is_dropped_off=False,
                         assigned_to=None, cell=None)
        db.session.add(load)
        load.save()
        return load

    def update_load(self, license_plate: str, almond_type: str, grower: str,
                    field: str, huller_ticket: str,
                    initial_weight: str, final_weight: str, user: User,
                    is_dropped_off: bool, cell: Grid_Cell,
                    inshell: bool, handler: str) -> None:
        '''
        Function that changes all the fields of a load
        Params:
        license_plate --> plate number of a truck
        date_entered --> date that load came to plantation
        almond_type --> type of almond
        grower --> grower name
        cell --> cell that this load gets dropped in
        field --> back or front field
        handler --> handler for the almonds
        inshell --> whether or not the almonds are in the shell
        huller_ticket --> ticket ID
        initial_weight --> weight of truck with almonds
        final_weight --> weight of truck without almonds
        user --> user to assign this load to
        is_dropped_off --> whether or not the load has been dropped at a
                           stockpile
        cell --> cell that this load will be dropped off at
        Returns: Nothing
        '''
        self.grower = grower
        self.almond_type = almond_type
        self.field = field
        self.initial_weight = initial_weight
        self.final_weight = final_weight
        self.total_weight = self.initial_weight - self.final_weight
        self.license_plate = license_plate
        self.huller_ticket = huller_ticket
        self.is_dropped_off = is_dropped_off
        self.inshell = inshell
        self.handler = handler

        if cell is None:
            self.cell = None
        else:
            self.cell = cell.id

        if user is None:
            self.assigned_to = None
        else:
            self.assigned_to = user.id

        self.save()

    def set_dropped_off(self, value: bool) -> None:
        '''
        Function that sets the is_dropped_off field
        Params:
        value --> new value of is_dropped_off
        Return: none
        '''

        self.is_dropped_off = value
        if value is True:
            cell = Grid_Cell.find_grid_cell_by_id(self.cell)
            cell.update_fullness(cell.fullness+1)
        self.save()

    def set_cell(self, cell: Grid_Cell) -> None:
        '''
        Function to set the gridcell that this load is assigned to
        Params:
        cell --> grid_cell this load will be put in
        Return: none
        '''

        self.cell = cell.id
        '''
        if there are no loads assigned or in transit then both are
        zero so we can reset, otherwise algo would be > fullness.
        otherwise if fullness is zero but there is something 
        on the way, then algofullness would be 1 and we dont 
        want to reset her
        '''
        if cell.algo_fullness == 0:
            cell.update_grower(self.grower)
            cell.update_handler(self.handler)
            cell.update_inshell(self.inshell)
            cell.update_almond(self.almond_type)
            cell.update_field(self.field)
        cell.update_algo_fullness(cell.algo_fullness + 1)
        self.save()

    def set_assigned_to(self, user: User) -> None:
        '''
        Function to set the user this load is assigned to
        Params:
        user --> a valid user to assign the load to
        Return: none
        '''

        self.assigned_to = user.id
        self.save()

    def unassign_user(self) -> None:
        '''
        Function used to set the assigned_to field to None so user
        can move on to next load
        Params: none
        Return: none
        '''
        self.assigned_to = None
        self.save()

    def set_final_weight(self, weight: float) -> None:
        '''
        Function that sets the final weight of almond load
        Params:
        weight --> final weight of truck after being emptied
        Return: None
        '''
        self.final_weight = weight
        self.total_weight = self.initial_weight - self.final_weight
        self.save()

    @staticmethod
    def find_load_by_id(load_id: int) -> Optional[Load_Info]:
        '''
        Finds a load in the database based on their id\n
        Params:\n
        load_id --> id of the load we are querying for
        Return:\n
        Load object with that load id
        '''
        return Load_Info.query.filter_by(id=load_id).first()

    @staticmethod
    def find_load_by_user(user: User) -> Optional[Load_Info]:
        '''
        Finds a load in the db that is assigned to a specified user
        Params:
        user --> user that should be queried for
        Return:
        Load object that is assigned to the user if any
        '''
        return Load_Info.query.filter_by(assigned_to=user.id).first()

    @staticmethod
    def get_all_loads() -> List[Load_Info]:
        '''
        Returns all loads in the database\n
        Params:\n
        None\n
        Return:\n
        Returns all loads in the database in a list\n
        '''
        return Load_Info.query.all()

    @staticmethod
    def get_unassigned_loads() -> List[Load_Info]:
        '''
        Find all loads in the database that are not assigned to a user\n
        Params:\n
        Return:\n
        All users whose assigned_to field is null in a list
        '''
        return Load_Info.query.filter_by(assigned_to=None)

    @staticmethod
    def get_active_loads() -> List[Load_Info]:
        '''
        Find all loads in the database that have not yet been dropped off\n
        Params:\n
        Return:\n
        All loads whose is_dropped_off field is false in a list\n
        '''
        return Load_Info.query.filter_by(is_dropped_off=False)

    @staticmethod
    def get_loads_missing_final_weight() -> List[Load_Info]:
        '''
        Find all loads in the database that have been dropped off
        but final weight is 0\n
        Params:\n
        Return:\n
        All loads whose is_dropped_off field is true, final_weight is 0 in a
        list\n
        '''
        return Load_Info.query.filter_by(is_dropped_off=True, final_weight=0)
