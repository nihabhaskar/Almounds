from __future__ import annotations
from ..setup import db
# from ..models.gridCell import Grid_Cell
# to be imported after gridcell is merged
from typing import Optional, Dict


class Grid(db.Model):
    '''
    Represents a grid in the database.\n
    Fields:\n
    id --> Grid ID. Unique to every grid.\n
    cells --> Number of cells in the grid.\n
    location --> Name of location.\n
    rows --> Number of rows in the grid.\n
    columns --> Number of columns in the grid.\n
    @author tiffany-meng
    '''
    __tablename__ = 'GRID'
    id = db.Column(db.Integer, primary_key=True, nullable=False)
    cells = db.Column(db.Integer, nullable=False)
    is_deleted = db.Column(db.Boolean, nullable=False)
    location = db.Column(db.String, nullable=False)
    rows = db.Column(db.Integer, nullable=False)
    columns = db.Column(db.Integer, nullable=False)

    def __repr__(self) -> str:
        '''
        Returns the name of the location of the grid as a string.\n
        Params: None.\n
        Returns: A string containing the location of the grid.\n
        '''
        return self.location

    def save(self) -> None:
        '''
        Saves the current object into the DB.\n
        Params: None.\n
        Returns: None.\n
        '''
        db.session.commit()

    def to_json(self) -> Dict[str, str]:
        '''
        Function that takes a grid object and returns it in dictionary
        form. Used on the API layer.\n
        Params: None.\n
        Returns: Dictionary of the grid info.\n
        '''
        ret = {}
        ret['id'] = self.id
        ret['cells'] = self.cells
        ret['location'] = self.location
        ret['rows'] = self.rows
        ret['columns'] = self.columns
        return ret

    def get_grid_location(self) -> str:
        '''
        Returns the name of the location of the grid.\n
        Params: None.\n
        Returns: The name of the location of the grid.\n
        '''
        return self.location

    def set_grid_location(self, new_name: str) -> None:
        '''
        Modifies the name of the location of the grid.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.location = new_name
        self.save()

    def delete_grid(self) -> None:
        '''
        Sets the deleted flag of the grid to deleted.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.is_deleted = True
        self.save()

    def restore_grid(self) -> None:
        '''
        Sets the deleted flag of the grid to false.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.is_deleted = False
        self.save()

    def get_num_rows(self) -> int:
        '''
        Retrieves the number of rows in the grid.\n
        Params: None.\n
        Returns: The number of rows in the grid.\n
        '''
        return self.rows

    def get_num_cols(self) -> int:
        '''
        Retrieves the number of columns in the grid.\n
        Params: None.\n
        Returns: The number of columns in the grid.\n
        '''
        return self.columns

    def set_dimensions(self, new_rows: int, new_cols: int, cells: int) -> None:
        '''
        Modifies the dimensions of the grid.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.rows = new_rows
        self.columns = new_cols
        self.cells = cells
        self.save()

    def set_num_cells(self, new_cells: int) -> None:
        '''
        Modifies the number of rows in the grid.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.cells = new_cells
        self.save()

    def toggle_grid_status(self) -> None:
        '''
        Toggles the is_deleted flag of the grid to resemble if it is deleted.\n
        Params: None.\n
        Returns: None.\n
        '''
        self.is_deleted = True if False else True
        self.save()

    @staticmethod
    def find_by_id(id: int) -> Optional[Grid]:
        '''
        Finds a grid by its id.\n
        Params: id - the id of the grid to look for.\n
        Returns: A grid with the passed in id if found. None if not found.\n
        '''
        g = Grid.query.filter_by(id=id).first()
        return g

    @staticmethod
    def find_by_location_name(nm: str) -> Optional[Grid]:
        '''
        Finds a grid by its location name.\n
        Params: id - the name of the grid to look for.\n
        Returns: A grid with the passed in name if found. None if not found.\n
        '''
        g = Grid.query.filter_by(location=nm).first()
        return g

    @staticmethod
    def create_grid(cells: int, location: str, rows: int, col: int) -> None:
        '''
        Creates a new grid object and adds it to the database.\n
        Params: cells - the number of cells in the new grid
        location - the location of the new grid\n
        rows - the number of rows in the new grid\n
        columns - the number of columns in the new grid\n
        Returns: None.\n
        '''
        grid = Grid(cells=cells, location=location, is_deleted=False,
                    rows=rows, columns=col)
        db.session.add(grid)
        grid.save()

    @staticmethod
    def find_all_active_grids() -> Optional[Grid]:
        '''
        Finds all current grids that have not been deleted.\n
        Params: None.\n
        Returns: A list of grids that have not been deleted.\n
        '''
        grids = Grid.query.filter_by(is_deleted=False).all()
        return grids if grids else None

    @staticmethod
    def find_all_deleted_grids() -> Optional[Grid]:
        '''
        Finds all current grids that have been deleted.\n
        Params: None.\n
        Returns: A list of grids that have been deleted.\n
        '''
        grids = Grid.query.filter_by(is_deleted=True).all()
        return grids if grids else None


'''
@staticmethod
    def find_all_grid_cells_for_grid(grid_id: int) -> List[Grid_Cell]:

        Finds all grid cells that are in a passed in grid and returns them as
        a list.\n
        Params: grid_id - the id of the grid that the cells belong to\n
        Returns: A list of grid cells in the passed in grid.\n
        TODO: wait until grid cell is merged

        return Grid_Cell.query.filter_by(grid=grid_id).all()
'''
