from math import pow
from numpy import inf
import heapq

# LISTS that need 'global' scope
list_of_cells = List[GridCell]
empty_cells = List[GridCell]
perfectCells = List[GridCell]
almostPCells = List[GridCell]

class Elevator:
    def __init__(self, name, x , y):
        self.name = name
        self.x = x
        self.y = y
    def __str__(self):
        return "Elevator: %s" % \
        (self.name)


# CELL CLASS
class Cell:
    def __init__(self, name, x ,y ):
        self.name = name
        self.x = x
        self.y = y
    def __str__(self):
        return "Elevator: %s" % \
        (self.name)

'''
findGridCells: To fill the original list of grid cells from DB
'''
def findGridCells(field: str, grower: str, almond_type: str, handler: str, inshell: bool): 

    # DONE! QUERY: query gridcells table for cells that are same field, grower, and alondy type as passed in
	list_of_cells += gridCell.find_same_load_info(grower, almond_type, field, handler, inshell)
	
    # DONE! QUERY: query gridcells table for cells where fullness = 0
    list_of_cells += gridCell.get_empty_grid_cells()

''' 
fillLists: To fill all the cell lists that will be used for all the cases
'''
def fillLists(list_of_cells):
    for cell in list_of_cells:
        if cell.fullness == 0:
            empty_cells += cell
        elif cell.fullness < 4:
            perfectCells += cell
        else:
            almostPCells += cell

''' 
fillLists: Fills q with cell list organized by distance from an elevator
'''
def distanceFromElevator(cellList: List[GridCell]):

    # FOR THIS Q --> 0 is dist, 1 is elevator, 2 is cell
     q = []
     # for loop over the cellsList
     for cell in cellList:
         minDist = float(inf)
         currEl = Elevator('null',0 ,0 )

         
         el1 = Elevator('el1', 5 ,6 )
         el2 = Cell('el2', 4 , 8)
         el3 = Cell('el3', 3 ,7)

         elevatorList = [ el1, el2, el3 ]
         # DONE! QUERY : query for available elevators
         elevatorList = elevator.find_all_available_elevators()

         for e in elevatorList:
             # will need to replace .x and .y calls with CELL MODEL CALLS
             # need to abs here?
             dist = abs(pow((e.x - cell.x) , 2) - pow((e.y - cell.y),2))
             if dist < minDist:
                 minDist = dist
                 currEl = e
         # push onto the PQ that we are returning
         heapq.heappush(q, ( minDist, currEl, cell ))

     return q

''' 
case1: exists in grid & is not full so should be added to that grid cell
'''
def case1(perfectCells: List[GridCell]):

    q = distanceFromElevator(perfectCells)
    while q:
        next_item = heapq.heappop(q)
            # returning name for NOW
            # return next_item[2].name
        return next_item[2]

''' 
case2: exists in grid & is full so add to neighbor
'''
# case 2 and 3 reuse same logic, what changes is what lists ( from DB are gathered/currently passed in )
def case2(almostPCells: List[GridCell]):

    q = distanceFromElevator(almostPCells)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)
        # 2 is cell location in PQ
        cell = next_item[2]

        # query database for empty_cells!!
        alECells = distToCell(cell)
        possibleFill = heapq.heappop(alEcells)

    return possibleFill

''' 
case3: doesn’t exist in grid & almond type exists 
'''
def case3(sameAlmondTypeList: List[GridCell] ):

    q = distanceFromElevator(sameAlmondTypeList)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)

        cell = next_item[2]

        listPossible = disToCell(cell)
        possibleFill = heapq.heappop(alEcells)
    
    return possibleFill

'''
helper for case 2 & 3 -->
organizes empty_cells from PQ in order of distances away from cell
'''
def distToCell(currCell : GridCell):
     # FOR THIS Q --> 0 is dist, 1 is cell
    alECells = []
    for eCell in empty_cells: # X AND Y will be cell MODEL calls
        minDist = abs(pow((currCell.x - eCell.x) , 2) - pow((currCell.y - eCell.y),2))
        heapq.heappush(alECells, ( minDist, eCell ))

    return alECells

def fillAlmondPQC3(almond_type: str):
    # DONE! QUERY --> query for all cells with same almond type
    sameAlmondTypeList = gridCell.find_same_almond(almond_type)

''' 
case4: does not exist in grid, can place wherever (with constraints duh) --> "Block"
'''
def case4():
    elevators = Elevator.get_all_elevators()
    q = elevators
    while q:
        next_item = heapq.heappop(q)
        empty_cells_E = findBlock(next_item) # finds empty cells in block
        if empty_cells_E not empty:
            CellNeigbor = empty_cells_E[0]
    
    return CellNeighbor

def case5():
    elevators = Elevator.get_all_elevators()
    q = elevators
     while q:
        next_item = heapq.heappop(q)
        # NEW METHOD cells that are empty and closest to nearest open elevator
        # empty cells near 'q'
        if empty_cells_E not empty:
            CellNeigbor = empty_cells_E[0]
    
    return CellNeighbor


'''
Helper for case 4 -->
finds empty cells in the block of the elevator
'''
def findBlock(elevator: Elevator):
    
    elevatorCell = elevator.gridCell
    gridCell = find_grid_cell_by_id(elevatorCell)
    elevatorBlock = gridCell.block
    
    # DONE! QUERY: for elevator passed in query for all the cells that are empty and in same block as elevator
    empty_elevator_cells = gridCell.get_empty_cells_in_same_block(elevatorBlock)
    
    return empty_elevator_cells

'''
MAIN --> 
'''
def findGridCell( load: Load ):
    
    # TODO QUERY: query for loads information NOT SURE IF THIS IS RIGHT LOL
    findGridCells(load.field, load.grower, load.almond_type, load.handler, load.inshell)
    fillLists(list_of_cells)

    '''
    CASE 1 --> exists in grid & is not full so should be added to that grid cell
    DONE! QUERY: check if cells exist in the grid with same almondType, Grower, Field, and NOT full
    '''
    case1Cells = gridCell.get_non_full_cells_with_same_load(load.grower, load.almond_type, load.field, load.handler, load.inshell)
    if( len(case1Cells) != 0 ):
        return case1(perfectCells)
    '''
    CASE 2 --> exists in grid & is full so add to neighbor
    DONE! QUERY: check if cells exist in the grid with same almondType, Grower, Field, and IS full
    '''
    case2Cells = gridCell.get_full_cells_with_same_load(load.grower, load.almond_type, load.field, load.handler, load.inshell)
    elif( len(case2Cells) != 0 ):
        return case2(almostPCells)
    ''' 
    CASE 3 --> doesn’t exist in grid & almond type exists
    DONE! QUERY: Check if cells exit with same almond type 
    '''
    case3Cells = gridCell.find_same_almond(load.almond_type)
    elif( len(case3Cells) != 0 ):
        fillAlmondPQC3(load.almond_type)
        return case3(almondPQ)
    ''' 
    CASE 4 --> doesn’t exist but block empty
    CASE 5 --> doesn't exist but block fuull
    '''
    else:
        CellNeighbor = case4()
        if CellNeighbor is None:
            return case5()
        return CellNeighbor

# TESTING!!!  DISTANCE FROM CELLS

print('Distance from Cells Testing')
print('---------------------------')

# example cell list
cell11 = Cell('cell1', 1 ,1)
cell22 = Cell('cell2', 0 , 0)
cell33 = Cell('cell3', 2 ,2)
cell32 = Cell('cell1', 3 ,2)
cell44 = Cell('cell2', 4 , 4)
cell34 = Cell('cell3', 3 ,4)


cellList = [ cell11, cell22, cell33, cell32, cell44, cell34 ]

q = distanceFromElevator(cellList)
while q:
    next_item = heapq.heappop(q)
    print(next_item)
print('\n')


# TESTING CASE 1 :

print('Case 1 Testing')
print('--------------')

#example cell list
cell1 = Cell('cell1', 1 ,1 )
cell2 = Cell('cell2', 0 , 0)
cell3 = Cell('cell3', 2 ,2)

perfectCells = [ cell1, cell2, cell3 ]

print( case1(perfectCells))
print('\n' )


