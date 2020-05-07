from src.setup import db
from typing import Dict, Optional
from __future__ import annotations

class Grid_Cell(db.Model):
    """
    Represents a grid cell in the database with relevant attributes\n
    Fields:\n
    id --> Grid cell ID. Unique to every grid cell.\n
    grid --> Determines which field a grid cell is located in.\n
    row --> Determines which row this particular grid cell is in the grid\n
    column --> Determines which column this particular grid cell is in the grid\n
    fullnes --> Determines how full this grid_cell is out of 4\n
    curr_grower --> The current grower of the load in this grid cell\n
    curr_almound --> The current almound type of the load in this grid cell\n
    is_deleted --> Determines whether a specific grid cell still exists in the graph\n
    @author ericnguyen
    """

    __tablename__ = 'GRID_CELL'
    id = db.Column(db.Integer, primary_key=True)
    grid = db.Column(db.Integer, unique=True, nullable=False)
    row = db.Column(db.Integer, unique=True, nullable=False)
    column = db.Column(db.Integer, unique=True, nullable=False)
    fullness = db.Column(db.Integer, nullable=False)
    curr_grower = db.Column(db.String, nullable=True)
    curr_almound = db.Column(db.String, nullable=True)
    curr_field = db.Column(db.String, nullable=True)
    is_deleted = db.Column(db.Boolean, nullable=False, default=True)

    def __repr__(self) -> str:
        return "Row: %s, Column: %s, Fullness: %d" % 
               (self.row, self.column, self.fullness)
    
    def save(self) -> None:
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        ret = {}
        ret['id'] = self.id
        ret['grid'] = self.grid
        ret['row'] = self.row
        ret['column'] = self.column
        ret['fullness'] = self.fullness
        ret['curr_grower'] = self.grower
        ret['curr_almound'] = self.almound
        ret['curr_field'] = self.field
        ret['is_deleted'] = self.is_deleted
        ret['fullness'] = self.fullness
        
        return ret

    @staticmethod
    def create_grid_cell(row=:int, column:int, grid:int) -> None
       '''
       Adds a grid cell to the database with the corresponding information.\n
       Params:\n
       row --> The row that the grid cell is located in\n
       column --> The column that the grid cell is located in\n
       grid --> The grid that the grid cell is located in\n
       '''
       grid_cell = Grid_Cell(grid=grid, row=row, column=column, fullness=0,
                             curr_grower=null, curr_almound=null, curr_field=null, 
                             is_deleted=False) 
       db.add(grid_cell)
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
    def find_grid_cell_by_location(row:int, column:int, grid:int) -> Optional[Grid_Cell]:
      ''' 
      Finds a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns a grid cell with the corresponding location\n
      '''
      return Grid_Cell.query.filter_by(row=row, column=column, grid=grid).first()

    @staticmethod
    def find_same_grower_info(curr_grower: str, curr_almound: str, cur_field: str) -> List[Grid_Cell]
      '''
      Finds all the grid cells that match the given grower, almound, and field.\n
      Params:\n
      curr_grower --> The given grower of the grid cell\n
      curr_almound --> The given almound type of the grid cell\n
      curr_field --> The given field of the grid cell\n
      Return:\n
      Returns a list of all the grid cells that have the given grower, almound, and field.\n
      '''
      return Grid_Cell.query.filter_by(curr_grower=curr_grower, curr_almound=curr_almound, 
                                       cur_field=curr_field)

    @staticmethod
    def find_same_almound(curr_almound: str) -> List[Grid_Cell]
      '''
      Finds all the grid cells that match the given almound type.\n
      Params:\n
      curr_almound --> The given almound type of the grid cell\n
      Return:\n
      Returns a list of all the grid cells that have the given nalmound type.\n
      '''
      return Grid_Cell.query.filter_by(curr_almound=curr_almound)

    @staticmethod
    def find_empty_grid_cells() -> List[Grid_Cell]
      '''
      Finds all the grid cells where fullness is zero.\n
      Params:\n
      None\n
      Return:\n
      Returns a list of all the empty grid cells.\n
      '''
      return Grid_Cell.query.filter_by(fullness=0)

    @staticmethod
    def find_not_full_cells_with_same_grower(curr_grower: str, 
                                             curr_almound: str, cur_field: str) -> List[Grid_Cell]
      '''
      Finds all the non-full grid cells that match the given grower, almound, and field.\n
      Params:\n
      curr_grower --> The given grower of the grid cell\n
      curr_almound --> The given almound type of the grid cell\n
      curr_field --> The given field of the grid cell\n
      Return:\n
      Returns a list of all the non-full grid cells that have the given grower, almound, and field.\n
      '''
      return Grid_Cell.query.filter_by(fullness<4, curr_grower=curr_grower, 
                                       curr_almound=curr_almound, cur_field=curr_field)

    @staticmethod
    def find_full_cells_with_same_grower(curr_grower: str, 
                                         curr_almound: str, cur_field: str) -> List[Grid_Cell]
      '''
      Finds all the full grid cells that match the given grower, almound, and field.\n
      Params:\n
      curr_grower --> The given grower of the grid cell\n
      curr_almound --> The given almound type of the grid cell\n
      curr_field --> The given field of the grid cell\n
      Return:\n
      Returns a list of all the full grid cells that have the given grower, almound, and field.\n
      '''
      return Grid_Cell.query.filter_by(fullness=4, curr_grower=curr_grower, 
                                       curr_almound=curr_almound, cur_field=curr_field)

    def delete_grid_cell(self) -> None
      '''
      Deletes a grid cell in the database.\n
      Params:\n
      None\n
      Return:\n
      None\n
      '''
      grid_cell = find_grid_cell_by_id(id)
      self.is_deleted = True
      self.save()

    def get_fullness(self) -> int
      ''' 
      Gets the fullness of a grid cell in the database.\n
      Params:\n
      None\n
      Returns:\n
      Returns an int representing the fullness\n
      '''
      return self.fullness
    
    def update_fullness(self, fullness:int) -> None
      '''
      Updates the fullness of a grid cell in the database.\n
      Params:\n
      fullness --> The new fullness of the grid cell\n
      Return:\n
      None\n
      '''
      self.fullness = fullness
      self.save()
   
    def get_grower(self) -> str
      '''
      Gets the grower of a grid cell in the database.\n
      Params:\n
      None\n
      Returns:\n
      Returns a string representing the grower.\n
      '''
      return self.curr_grower

    def update_grower(self, curr_grower: str) -> str
      ''' 
      Updates the grower of a grid cell in the database.\n
      Params:\n
      curr_grower --> The new grower of the grid cell\n
      Returns:\n
      Returns a string representing the grower.\n
      '''
      self.curr_grower = curr_grower
      self.save()
    
    def get_almound(self) -> str
      '''
      Gets the almound type of a grid cell in the database.\n
      Params:\n
      None\n
      Returns:\n
      Returns a string representing the almound type.\n
      '''
      return self.curr_almound

    def update_almound(self, curr_almound: str) -> None
      '''
      Updates the almound type of a grid cell in the database.\n
      Params:\n
      curr_almound --> The new almound type of the grid cell\n
      Return:\n
      None\n
      '''
      self.curr_almound = curr_almound
      self.save()
   
    def get_field(self) -> str
      '''
      Gets the field of a grid cell in the database.\n
      Params:\n
      None\n
      Returns:\n
      Returns a string representing the field.\n
      '''
      return self.curr_field

    def update_field(self, curr_field:str) -> None
      '''
      Updates the field of a grid cell in the database.\n
      Params:\n
      curr_field --> The new field of the grid cell\n
      Return:\n
      None\n
      '''
      self.curr_field = curr_field
      self.save()
  