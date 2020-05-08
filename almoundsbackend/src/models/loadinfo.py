from almoundsbackend.src.setup import db
from datetime import datetime
from typing import Dict
from queue import PriorityQueue


class Load_Info(db.Model):
    """
    Represents a load of almonds.
    Fields:
    id --> unique identifier of a load
    license_plate --> plate number of a truck
    date_entered --> date that load came to plantation
    almond_type --> type of almond
    grower --> grower name
    cell --> cell that this load gets dropped in
    field --> back or front field
    huller_ticket --> ticket ID
    initial_weight --> weight of truck with almonds
    final_weight --> weight of truck without almonds
    is_assigned --> whether the load has been assigned to a grid cell???
    is_droped_off --> whether or not the load has been dropped at a stockpile
    @author s3yao
    """

    # should any of them need to be nullable
    __tablename__ = 'Load_Info'
    id = db.Column(db.Integer, primary_key=True, nullable=False)
    license_plate = db.Column(db.String(255), nullable=False)
    date_entered = db.Column(db.DateTime, nullable=True,
                            default=datetime.now())
    almond_type = db.Column(db.String(255), nullable=False)
    grower = db.Column(db.String(255), nullable=False)
    cell = db.Column(db.Integer, db.ForeignKey('gridcell.id'),     #how does the foreign key work
            nullable=True)
    field = db.Column(db.String(255), nullable=False)           # 0-back, 1-front
    huller_ticket = db.Column(db.String(255), nullable=False)
    initial_weight = db.Column(db.Float, nullable=False)
    final_weight = db.Column(db.Float, nullable=False)
    assigned_to = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    is_dropped_off = db.Column(db.Boolean, nullable=False, default=False)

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
        ret['date_entered'] = self.date_entered
        ret['almond_type'] = self.almond_type
        ret['grower'] = self.grower
        ret['cell'] = self.cell
        ret['field'] = self.field
        ret['huller_ticket'] = self.huller_ticket
        ret['initial_weight'] = self.initial_weight
        ret['final_weight'] = self.final_weight
        ret['assigned_to'] = self.is_assigned
        ret['is_dropped_off'] = self.is_dropped_off
        return ret

    @staticmethod
    def create_load(license_plate: str, almond_type: str, grower: str, 
                    field: int, huller_ticket: str) -> None:
        '''
        Function that sets the license plate, almond type, grower and huller ticket.\n
        Params:
        license_plate --> license plate for this truck
        almond_type --> almond type that this truck is delivering
        grower --> grower that the truck is delivering for
        huller_ticket --> ticket id from the weigh station
        Returns: Nothing
        '''

        load = Load_Info(license_place=license_plate, date_entered=datetime.now(), 
                         almond_type=almond_type, grower=grower, cell=None, field=field,
                         huller_ticket=huller_ticket, initial_weight=0, final_weight=0,
                         is_assigned=None, is_dropped_off=False)
        db.session.add(load)
        load.save()

    def toggle_is_dropped_off(self) -> None:
        '''
        Function that toggles the is_dropped_off field
        Params: none
        Return: none
        '''

        if self.is_dropped_off == True:
            self.is_dropped_off = False
        else:
            self.is_dropped_off = True
        self.save()


    """ 
    def set_cell(self, cell: gridcell) -> None:  # replace with db name
        '''
        Function to set the gridcell that this load is assigned to
        Params: a grid cell
        Return: none
        '''

        self.cell = cell
        self.save()
         """

    """ 
    def set_assigned_to(self, user: User) -> None:
        '''
        Function to set the user this load is assigned to
        Params: user id
        Return: none
        '''

        self.assigned_to = user
        self.save() 
        """

    def set_initial_weight(self, weight: float) -> None:  # maybe combine with of truck info?
        '''
        Function that sets the initial weight of almond load
        Params:
        weight --> initial weight of truck with almonds
        '''
        self.initial_weight = weight
        self.save()

    def set_final_weight(self, weight: float) -> None: 
        '''
        Function that sets the final weight of almond load
        Params:
        weight --> final weight of truck after being emptied
        '''
        self.initial_weight = weight
        self.save()

    '''
    Things to implement
    update_load
    find_load_by_id @static query maybe by huller ticket id?
    find_load_by_almond_grower @static query
    find_load_by_almond @static query
    get_all_loads @static query
    '''

    @staticmethod
    def find_load_by_id(load_id: int) -> Load_Info:
        '''
        Finds a load in the database based on their id/id\n
        Params:\n
        load_id --> id of the load we are querying for
        Return:\n
        User object with that load id
        '''
        return Load_Info.query.filter_by(id=load_id).first()

    """ def distance_from_elevator(cell_list) -> PriorityQueue:
        distances = PriorityQueue()
        for cell in cell_list:
            min = 500
            elevator = None
            for el in elevators:            # query for available elevators
                distance = ((el.cell.row - cell.row)**2 + (el.cell.col - cell.col)**2)**(1/2)
                if distance < min:
                    min = distance
                    elevator = el
            distances.put(cell,(elevator,min))
        return distances



    # findcell() algorithm?
    def findcell(self,) """