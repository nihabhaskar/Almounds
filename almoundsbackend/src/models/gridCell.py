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

    __tablename__ = 'grid_cell'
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
    def delete_grid_cell_by_id(id:int) -> None
      '''
      Deletes a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      '''

      grid_cell = find_grid_cell_by_id(id)
      grid_cell.is_deleted = True
      grid_cell.save()

    @staticmethod
    def delete_grid_cell_by_location(row:int, column:int, grid:int) -> None
      ''' 
      Delters a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      '''
     
      grid_cell = find_grid_cell_by_location(row, column, grid)
      grid_cell.is_deleted = True
      grid_cell.save()

    @staticmethod
    def get_fullness_by_id(id:int) -> int
      '''
      Gets the fullness of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      Returns:\n
      Returns an int representing the fullness\n
      '''
       
      grid_cell = find_grid_cell_by_id(id)
      return grid_cell.fullness

    @staticmethod
    def get_fullness_by_location(row:int, column:int, grid:int) -> int
      ''' 
      Gets the fullness of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns an int representing the fullness\n
      '''
       
      grid_cell = find_grid_cell_by_location(row, column, grid)
      return grid_cell.fullness
    
    @staticmethod
    def update_fullness_by_id(id:int, fullness:int) -> None
      '''
      Updates the fullness of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      fullness --> The new fullness of the grid cell
      '''

      grid_cell = find_grid_cell_by_id(id)
      grid_cell.fullness = fullness
      grid_cell.save()
   
    @staticmethod
    def update_fullness_by_location(row:int, column:int, grid:int, fullness:int) -> None
      ''' 
      Updates the fullness of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      fullness --> The new fullness of the grid cell
      '''

      grid_cell = find_grid_cell_by_location(row, column, grid)
      grid_cell.fullness = fullness
      grid_cell.save()

    @staticmethod
    def get_grower_by_id(id:int) -> str
      '''
      Gets the grower of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      Returns:\n
      Returns a string representing the grower\n
      '''
       
      grid_cell = find_grid_cell_by_id(id)
      return grid_cell.curr_grower

    @staticmethod
    def get_grower_by_location(row:int, column:int, grid:int) -> str
      ''' 
      Gets the grower of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns a string representing the grower\n
      '''
       
      grid_cell = find_grid_cell_by_location(row, column, grid)
      return grid_cell.curr_grower
    
    @staticmethod
    def update_grower_by_id(id:int, curr_grower:str) -> None
      '''
      Updates the grower of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      curr_grower --> The new grower of the grid cell
      '''

      grid_cell = find_grid_cell_by_id(id)
      grid_cell.curr_grower = curr_grower
      grid_cell.save()
   
    @staticmethod
    def update_grower_by_location(row:int, column:int, grid:int, curr_grower:str) -> None
      ''' 
      Updates the grower of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      curr_grower --> The new grower of the grid cell
      '''

      grid_cell = find_grid_cell_by_location(row, column, grid)
      grid_cell.curr_grower = curr_grower
      grid_cell.save()


    @staticmethod
    def get_almound_by_id(id:int) -> str
      '''
      Gets the almound type of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      Returns:\n
      Returns a string representing the almound type\n
      '''
       
      grid_cell = find_grid_cell_by_id(id)
      return grid_cell.curr_almound

    @staticmethod
    def get_almound_by_location(row:int, column:int, grid:int) -> str
      ''' 
      Gets the almound type of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns a string representing the almound type\n
      '''
       
      grid_cell = find_grid_cell_by_location(row, column, grid)
      return grid_cell.curr_almound
    
    @staticmethod
    def update_almound_by_id(id:int, curr_almound:str) -> None
      '''
      Updates the almound type of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      curr_almound --> The new almound type of the grid cell
      '''

      grid_cell = find_grid_cell_by_id(id)
      grid_cell.curr_almound = curr_almound
      grid_cell.save()
   
    @staticmethod
    def update_almound_by_location(row:int, column:int, grid:int, curr_almound:str) -> None
      ''' 
      Updates the almound type of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      curr_almound --> The new almound type of the grid cell
      '''

      grid_cell = find_grid_cell_by_location(row, column, grid)
      grid_cell.curr_almound = curr_almound
      grid_cell.save()

    @staticmethod
    def get_field_by_id(id:int) -> str
      '''
      Gets the field of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      Returns:\n
      Returns a string representing the field\n
      '''
       
      grid_cell = find_grid_cell_by_id(id)
      return grid_cell.curr_field

    @staticmethod
    def get_field_by_location(row:int, column:int, grid:int) -> str
      ''' 
      Gets the field of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      Returns:\n
      Returns a string representing the field\n
      '''
       
      grid_cell = find_grid_cell_by_location(row, column, grid)
      return grid_cell.curr_field
    
    @staticmethod
    def update_field_by_id(id:int, curr_field:str) -> None
      '''
      Updates the field of a grid cell in the database based on its id.\n
      Params:\n
      id --> The id of a specific grid cell\n
      curr_field --> The new field of the grid cell
      '''

      grid_cell = find_grid_cell_by_id(id)
      grid_cell.curr_field = curr_field
      grid_cell.save()
   
    @staticmethod
    def update_field_by_location(row:int, column:int, grid:int, curr_field:str) -> None
      ''' 
      Updates the field of a grid cell in the database based on its location.\n
      Params:\n
      row --> The row that the grid cell is located in\n
      column --> The column that the grid cell is located in\n
      grid --> The grid that the grid cell is located in\n
      curr_field --> The new field of the grid cell
      '''

      grid_cell = find_grid_cell_by_location(row, column, grid)
      grid_cell.curr_field = curr_field
      grid_cell.save()








