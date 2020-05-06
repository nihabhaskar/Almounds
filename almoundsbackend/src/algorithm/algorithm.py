# from src.models.load import Load
# from src.models.grid_cell import GridCell
# from src.models.elevator import Elevator


def findCell(l: Load):
	l_almond_type = l.almond_type()
	l_field = l.field()
	l_grower = l.grower()

	elevators = Elevator.get_all_elevators()




def findElevator():
	# will return a list 
	# ask eric bc he's working on this one lol
	elevators = Elevator.get_all_elevators()

def findGridCells(field: str, grower: str, almond_type: str): 
	#Optional[List[GridCell]]
	list += GridCell.query.filter_by(field=field, grower=grower, almond_type=almond_type)
	list += GridCell.query.filter_by(fullness=0)
	return list
