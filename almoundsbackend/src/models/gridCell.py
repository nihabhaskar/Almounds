from __future__ import annotations
from src.setup import db
from typing import Dict, Optional, List
from sqlalchemy import or_


class Grid_Cell(db.Model):
    """
    Represents a grid cell in the database with relevant attributes\n
    Fields:\n
    id --> Grid cell ID. Unique to every grid cell.\n
    grid --> Determines which field a grid cell is located in.\n
    row --> Determines which row this particular grid cell is in the grid\n
    col --> Determines which column this particular grid cell is in the grid\n
    block --> The block that a particular grid cell is in. 
    fullnes --> Determines how full this grid_cell is out of 4\n
    algo_fullness --> Number of loads in this grid cell + assigned to this cell\n
    curr_grower --> The current grower of the load in this grid cell\n
    curr_almond --> The current almond type of the load in this grid cell\n
    curr_field --> The currend field of the load in the grid cell\n
    curr_handler --> The current handler of the load in the grid cell\n
    is_deleted --> Determines whether a specific grid cell still exists in the 
                   graph\n
    is_invalid --> Whether a grid cell is valid or not haha
    @author ericnguyen
    """

    __tablename__ = 'GRID_CELL'
    id = db.Column(db.Integer, primary_key=True)
    grid = db.Column(db.Integer, unique=True, nullable=False)
    row = db.Column(db.Integer, nullable=False)
    col = db.Column(db.Integer, nullable=False)
    block = db.Column(db.String, nullable=False)
    fullness = db.Column(db.Integer, nullable=False)
    algo_fullness = db.Column(db.Integer, nullable=False)
    curr_grower = db.Column(db.String, nullable=True)
    curr_almond = db.Column(db.String, nullable=True)
    curr_field = db.Column(db.String, nullable=True)
    curr_handler = db.Column(db.String, nullable=True)
    inshell = db.Column(db.Boolean, nullable=False, default=True)
    is_deleted = db.Column(db.Boolean, nullable=False, default=False)
    is_invalid = db.Column(db.Boolean, nullable=False, default=False)

    def __lt__(self, other):
        return self.id < other.id

    def __repr__(self) -> str:
        return "ID %d, Row %d, Column %d" % (self.id, self.row, self.col)

    def save(self) -> None:
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        ret = {}
        ret['id'] = self.id
        ret['grid'] = self.grid
        ret['row'] = self.row
        ret['col'] = self.col
        ret['block'] = self.block
        ret['fullness'] = self.fullness
        ret['algo_fullness'] = self.algo_fullness
        ret['curr_grower'] = self.curr_grower
        ret['curr_almond'] = self.curr_almond
        ret['curr_field'] = self.curr_field
        ret['curr_handler'] = self.curr_handler
        ret['inshell'] = self.inshell
        ret['is_deleted'] = self.is_deleted
        ret['is_invalid'] = self.is_invalid
        ret['fullness'] = self.fullness

        return ret

    # STATIC METHODS
    @staticmethod
    def create_grid_cell(row:int, col:int, grid:int, block:str) -> None:
       '''
       Adds a grid cell to the database with the corresponding information.\n
       Params:\n
       row --> The row that the grid cell is located in\n
       col --> The column that the grid cell is located in\n
       grid --> The grid that the grid cell is located in\n
       block --> The block that the grid cell is located in\n
       '''
       grid_cell = Grid_Cell(grid=grid, row=row, col=col,block=block, fullness=0,
                             algo_fullness=0, curr_grower="", curr_almond="",
                             curr_field="", curr_handler="",inshell=False,
                             is_deleted=False, is_invalid=False) 
       db.session.add(grid_cell)
       grid_cell.save() 
    
    @staticmethod
    def find_grid_cell_by_id(id:int) -> Optional[Grid_Cell]:
      ''' 
      Finds a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      Returns:\n
      Returns a grid cell with the corresponding id\n
      '''
      return Grid_Cell.query.filter_by(id=id).first()
    
    @staticmethod
    def find_grid_cell_by_location(row:int, 
                          col:int, grid:int) -> Optional[Grid_Cell]:
      ''' 
      Finds a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      col --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns a grid cell with the corresponding location\n
      '''
      return Grid_Cell.query.filter_by(row=row, col=col, 
                                      grid=grid, is_deleted=False).first()

    @staticmethod
    def get_all_cells_in_grid(grid:int) -> List[Grid_Cell]:
      '''
      Finds all the grid cells that are in a specified grid.\n
      Params:\n
      None\n
      Return:\n
      Returns a list of all the grid cells in the specified grid.\n
      '''
      return Grid_Cell.query.filter_by(grid=grid).all()

    @staticmethod
    def get_blocked_cells_in_grid(grid:int) -> List[Grid_Cell]:

      '''
      Finds all the grid cells that are in a specified grid.\n
      Params:\n
      None\n
      Return:\n
      Returns a list of all the grid cells in the specified grid.\n
      '''
      return Grid_Cell.query.filter_by(grid=grid, is_invalid=True).all()

    # CLASS METHODS
    def delete_grid_cell(self) -> None:
        '''
        Deletes a grid cell in the database.\n
        Params:\n
        None\n
        Return:\n
        None\n
        '''
        self.is_deleted = True
        self.save()

    def invalidate_grid_cell(self) -> None:
        '''
        Invalidates a grid cell in the database.\n
        Params:\n
        None\n
        Return:\n
        None\n
        '''
        self.is_invalid = True
        self.save()
    
    def get_fullness(self) -> int:
        ''' 
        Gets the fullness of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns an int representing the fullness\n
        '''
        return self.fullness

    def delete_grid_cell(self) -> None:
        '''
        Deletes a grid cell in the database.\n
        Params:\n
        None\n
        Return:\n
        None\n
        '''
        self.is_deleted = True
        self.save()
    
    def get_fullness(self) -> int:
        ''' 
        Gets the fullness of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns an int representing the fullness\n
        '''
        return self.fullness


    def update_fullness(self, fullness: int) -> None:
        '''
        Updates the fullness of a grid cell to the passed in value.\n
        Params:\n
        fullness --> The new fullness of the grid cell\n
        Return:\n
        None\n
        '''
        self.fullness = fullness
        self.save()

    def update_algo_fullness(self, fullness: int) -> None:
        '''
        Updaes the algo fullness of a grid cell to the passed in val.\n
        Used when a load is MOVED in MANUAL OVERRIDE.\n
        Params:\n
        fullness --> The new algo fullness of the grid cell\n
        Return:\n
        None\n
        '''
        self.algo_fullness = fullness
        if self.algo_fullness == 0 and self.fullness == 0:
            self.update_grower("")
            self.update_handler("")
            self.update_field("")
            self.update_almond("")
            self.update_inshell(False)
        self.save()


    def empty_cell(self) -> None:
        '''
        Updates the fullness of a grid cell to 0 in the database.\n
        Params:\n
        fullness --> The new fullness of the grid cell\n
        Return:\n
        None\n
        '''
        # Resets fullness of grid cell, algo_fullness is loads in transit
        if self.algo_fullness - self.fullness != 0:
            self.algo_fullness = self.algo_fullness - self.fullness
        else:
            self.algo_fullness = 0
        self.fullness = 0

        # Reset all fields of grid cell
        if self.algo_fullness == 0 and self.fullness == 0:
            self.update_grower("")
            self.update_handler("")
            self.update_field("")
            self.update_almond("")
            self.update_inshell(False)

        self.save()

    def restore_grid_cell(self) -> None:
      '''
      Sets the deleted flag of the grid to false.\n
      Params: None.\n
      Returns: None.\n
      '''
      self.is_deleted = False
      self.save()


    def get_grower(self) -> str:
        '''
        Gets the grower of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns a string representing the grower.\n
        '''
        return self.curr_grower

    def update_grower(self, curr_grower: str) -> str:
        ''' 
        Updates the grower of a grid cell in the database.\n
        Params:\n
        curr_grower --> The new grower of the grid cell\n
        Returns:\n
        Returns a string representing the grower.\n
        '''
        self.curr_grower = curr_grower
        self.save()

    def get_almond(self) -> str:
        '''
        Gets the almond type of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns a string representing the almond type.\n
        '''
        return self.curr_almond

    def update_almond(self, curr_almond: str) -> None:
        '''
        Updates the almond type of a grid cell in the database.\n
        Params:\n
        curr_almond --> The new almond type of the grid cell\n
        Return:\n
        None\n
        '''
        self.curr_almond = curr_almond
        self.save()

    def get_field(self) -> str:
        '''
        Gets the field of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns a string representing the field.\n
        '''
        return self.curr_field

    def update_field(self, curr_field: str) -> None:
        '''
        Updates the field of a grid cell in the database.\n
        Params:\n
        curr_field --> The new field of the grid cell\n
        Return:\n
        None\n
        '''
        self.curr_field = curr_field
        self.save()

    def get_handler(self) -> str:
        '''
        Gets the handler of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns a string representing the handler.\n
        '''
        return self.curr_handler

    def update_handler(self, curr_handler: str) -> None:
        '''
        Updates the handler of a grid cell in the database.\n
        Params:\n
        curr_handler --> The new handler of the grid cell\n
        Return:\n
        None\n
        '''
        self.curr_handler = curr_handler
        self.save()

    def get_inshell(self) -> str:
        '''
        Gets the shell type of a grid cell in the database.\n
        Params:\n
        None\n
        Returns:\n
        Returns a bool representing whether a nut is in shell or not.\n
        '''
        return self.inshell

    def update_inshell(self, inshell: bool) -> None:
        '''
        Updates the shell type of a grid cell in the database.\n
        Params:\n
        inshell --> Determines if an almond type is in shell or not\n
        Return:\n
        None\n
        '''
        self.inshell = inshell
        self.save()

    # ALGORITHM  METHODS
    @staticmethod
    def find_same_load_info(curr_grower: str, curr_almond: str,
                            curr_field: str, curr_handler: str,
                            inshell: bool) -> List[Grid_Cell]:
        '''
        Finds all the grid cells that match the given grower,
        almond, and field.\n
        Params:\n
        curr_grower --> The given grower of the grid cell\n
        curr_almond --> The given almond type of the grid cell\n
        curr_field --> The given field of the grid cell\n
        curr_handler --> The handler of a given grid cell\n
        inshell --> Determines if an almond type is in shell or not\n
        Return:\n
        Returns a list of all the grid cells that have the given
        grower, almond, inshell type, and field.\n
        '''
        return Grid_Cell.query.filter_by(curr_grower=curr_grower,
                                         curr_almond=curr_almond,
                                         curr_field=curr_field,
                                         curr_handler=curr_handler,
                                         inshell=inshell, 
                                         is_deleted=False,
                                         is_invalid=False).all()

    @staticmethod
    def find_same_almond(curr_almond: str) -> List[Grid_Cell]:
        '''
        Finds all the grid cells that match the given almond type.\n
        Params:\n
        curr_almond --> The given almond type of the grid cell\n
        Return:\n
        Returns a list of all the grid cells that have the given
        nalmond type.\n
        '''
        return Grid_Cell.query.filter_by(curr_almond=curr_almond,
                                         is_deleted=False, is_invalid=False).all()

    @staticmethod
    def get_empty_grid_cells() -> List[Grid_Cell]:
        '''
        Finds all the grid cells where (algo)fullness is zero.\n
        Params:\n
        None\n
        Return:\n
        Returns a list of all the empty grid cells.\n
        '''
        return Grid_Cell.query.filter_by(algo_fullness=0, is_deleted=False,
                                         is_invalid=False).all()

    @staticmethod
    def get_empty_cells_in_same_block(block: str) -> List[Grid_Cell]:
        '''
        Finds all the grid cells that are in the same block.\n
        Params:\n
        block --> The block which we need to find grid cells in
        Return:\n
        Returns a list of all the empty grid cells that are in a given block.\n
        '''
        return Grid_Cell.query.filter_by(algo_fullness=0, block=block,
                                         is_deleted=False, is_invalid=False)

    @staticmethod
    def get_non_full_cells_with_same_load(curr_grower: str,
                                          curr_almond: str,
                                          curr_field: str,
                                          curr_handler: str,
                                          inshell: bool) -> List[Grid_Cell]:
        '''
        Finds all the non-full grid cells that match the given
        grower, almond, and field.\n
        Params:\n
        curr_grower --> The given grower of the grid cell\n
        curr_almond --> The given almond type of the grid cell\n
        curr_field --> The given field of the grid cell\n
        curr_handler --> The handler of a given grid cell\n
        inshell --> Determines if an almond type is in shell or not\n
        Return:\n
        Returns a list of all the non-full grid cells that have
        the given grower, almond, inshell type and field.\n
        '''

        return Grid_Cell.query.filter(or_(Grid_Cell.algo_fullness == 1,
                                      Grid_Cell.algo_fullness == 2,
                                      Grid_Cell.algo_fullness == 3),
                                      Grid_Cell.curr_grower == curr_grower,
                                      Grid_Cell.curr_almond == curr_almond,
                                      Grid_Cell.curr_field == curr_field,
                                      Grid_Cell.curr_handler == curr_handler,
                                      Grid_Cell.inshell == inshell,
                                      Grid_Cell.is_deleted == False,
                                      Grid_Cell.is_invalid == False).all()

    @staticmethod
    def get_full_cells_with_same_load(curr_grower: str,
                                      curr_almond: str, curr_field: str,
                                      curr_handler: str,
                                      inshell: bool) -> List[Grid_Cell]:
        '''
        Finds all the full grid cells that match the given
        grower, al:mond, and field.\n
        Params:\n
        curr_grower --> The given grower of the grid cell\n
        curr_almond --> The given almond type of the grid cell\n
        curr_field --> The given field of the grid cell\n
        curr_handler --> The handler of a given grid cell\n
        inshell --> Determines if an almond type is in shell or not\n
        Return:\n
        Returns a list of all the full grid cells that have the
        given grower, almond, shell type, and field.\n
        '''
        return Grid_Cell.query.filter_by(algo_fullness=4,
                                         curr_grower=curr_grower,
                                         curr_almond=curr_almond,
                                         curr_field=curr_field,
                                         curr_handler=curr_handler,
                                         inshell=inshell,
                                         is_deleted=False,
                                         is_invalid=False).all()
