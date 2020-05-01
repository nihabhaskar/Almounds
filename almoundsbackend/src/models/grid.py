from almoundsbackend.src.setup import db
from typing import Dict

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
    __tablename__ = 'grid'
    id = db.Column(db.Integer, primary_key=True)
    cells = db.Column(db.Integer, nullable=False)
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

    @staticmethod
    def create_grid(cells: int, location: int, rows: int, columns: int) -> None:
        '''
        Creates a new grid object and adds it to the database.\n
        Params: cells - the number of cells in the new grid
        location - the location of the new grid
        rows - the number of rows in the new grid
        columns - the number of columns in the new grid
        Returns: None.\n
        '''
        grid = Grid(cells=cells, location=location, rows=rows, columns=columns)
        db.add(grid)
        grid.save()
    


    
    
