from math import pow
from numpy import inf
import heapq
from ..models.gridCell import Grid_Cell
from ..models.elevator import Elevator
from ..models.loadinfo import Load_Info
from typing import List

# LISTS that need 'global' scope
list_of_cells = []
empty_cells = []
perfectCells = []
almostPCells = []

def findTotalGridCells(field: str, grower: str, almond_type: str, handler: str, inshell: bool):
    '''
    findGrid_Cells: To fill the original list of grid cells from DB
    '''
    global list_of_cells 
    # DONE! QUERY: query Grid_Cells table for cells that are same field, grower, and alondy type as passed in
    list_of_cells += Grid_Cell.find_same_load_info(grower, almond_type, field, handler, inshell)

    # DONE! QUERY: query Grid_Cells table for cells where fullness = 0
    list_of_cells += Grid_Cell.get_empty_grid_cells()


def fillLists(list_of_cells):
    '''
    fillLists: To fill all the cell lists that will be used for all the cases
    '''
    global empty_cells
    global perfectCells
    global almostPCells

    for cell in list_of_cells:
        if cell.fullness == 0:
            empty_cells.append(cell)
        elif cell.fullness < 4:
            perfectCells.append(cell)
        else:
            almostPCells.append(cell)


def distanceFromElevator(cellList: List[Grid_Cell]):
    '''
    fillLists: Fills q with cell list organized by distance from an elevator
    '''
    # FOR THIS Q --> 0 is dist, 1 is elevator, 2 is cell
    q = []
    # for loop over the cellsList
    for cell in cellList:
        minDist = float(inf)

        # DONE! QUERY : query for available elevators
        elevatorList = Elevator.find_all_available_elevators()

        for e in elevatorList:
            # will need to replace .x and .y calls with CELL MODEL CALLS
            # need to abs here?
            gridCell = Grid_Cell.find_grid_cell_by_id(e.grid_cell)
            dist = abs(pow((gridCell.row - cell.row), 2) - pow((gridCell.col - cell.col), 2))
            if dist < minDist:
                minDist = dist
                currEl = e
        # push onto the PQ that we are returning
        heapq.heappush(q, (minDist, currEl, cell))
        print(q)

    return q


def case1(perfectCells: List[Grid_Cell]):
    '''
    case1: exists in grid & is not full so should be added to that grid cell
    '''
    print("here!!")
    q = []
    q = distanceFromElevator(perfectCells)
    while q:
        next_item = heapq.heappop(q)
        # returning name for NOW
        # return next_item[2].name
        print(next_item)
        return next_item[2]


# case 2 and 3 reuse same logic, what changes is what lists (from DB are gathered/ currently passed in)
def case2(almostPCells: List[Grid_Cell]):
    '''
    case2: exists in grid & is full so add to neighbor
    '''
    q = []
    q = distanceFromElevator(almostPCells)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)
        # 2 is cell location in PQ
        cell = next_item[2]

        # query database for empty_cells!!
        allECells = distToCell(cell)
        possibleFill = heapq.heappop(allECells)

    return possibleFill[1]


def case3(sameAlmondTypeList: List[Grid_Cell]):
    '''
    case3: doesn’t exist in grid & almond type exists
    '''
    q = []
    q = distanceFromElevator(sameAlmondTypeList)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)

        cell = next_item[2]

        listPossible = distToCell(cell)
        possibleFill = heapq.heappop(listPossible)
    
    print(possibleFill)
    return possibleFill[1]


def distToCell(currCell: Grid_Cell):
    '''
    helper for case 2 & 3 -->
    organizes empty_cells from PQ in order of distances away from cell
    '''
    # FOR THIS Q --> 0 is dist, 1 is cell
    alECells = []
    for eCell in empty_cells:  # X AND Y will be cell MODEL calls
        minDist = abs(pow((currCell.row - eCell.row), 2) - pow((currCell.col - eCell.col), 2))
        heapq.heappush(alECells, (minDist, eCell))
    return alECells


def fillAlmondPQC3(almond_type: str):
    # DONE! QUERY --> query for all cells with same almond type
    sameAlmondTypeList = Grid_Cell.find_same_almond(almond_type)
    return sameAlmondTypeList


def case4():
    '''
    case4: does not exist in grid, can place wherever (with constraints duh) --> "Block"
    '''
    q = []
    elevators = Elevator.get_all_elevators()
    q = elevators
    while q:
        next_item = heapq.heappop(q)
        empty_cells_E = findBlock(next_item)  # finds empty cells in block
        if empty_cells_E is not None:
            CellNeighbor = empty_cells_E[0]
    return CellNeighbor


def case5():
    elevators = Elevator.get_all_elevators()
    q = elevators
    '''
    while q:
        next_item = heapq.heappop(q)
        # NEW METHOD cells that are empty and closest to nearest open elevator
        # empty cells near 'q'
        if empty_cells_E is not None:
            CellNeighbor = empty_cells_E[0]
    return CellNeighbor
    '''
    return None


def findBlock(elevator: Elevator):
    '''
    Helper for case 4 -->
    finds empty cells in the block of the elevator
    '''
    gridCell = Grid_Cell.find_grid_cell_by_id(elevator.grid_cell)
    elevatorBlock = gridCell.block

    # DONE! QUERY: for elevator passed in query for all the cells that are empty and in same block as elevator
    empty_elevator_cells = Grid_Cell.get_empty_cells_in_same_block(elevatorBlock)

    return empty_elevator_cells


def findGridCell(load: Load_Info):
    '''
    MAIN -->
    '''
    global list_of_cells
    global empty_cells
    global perfectCells
    global almostPCells

    list_of_cells = []
    empty_cells = []
    perfectCells = []
    almostPCells = []

    # TODO QUERY: query for loads information NOT SURE IF THIS IS RIGHT LOL
    findTotalGridCells(load.field, load.grower, load.almond_type, load.handler, load.inshell)
    fillLists(list_of_cells)

    case1Cells = Grid_Cell.get_non_full_cells_with_same_load(load.grower, load.almond_type, load.field, load.handler, load.inshell)
    print(case1Cells)
    case2Cells = Grid_Cell.get_full_cells_with_same_load(load.grower, load.almond_type, load.field, load.handler, load.inshell)
    case3Cells = Grid_Cell.find_same_almond(load.almond_type)

    if(len(case1Cells) != 0):
        '''
        CASE 1 --> exists in grid & is not full so should be added to that grid cell
        DONE! QUERY: check if cells exist in the grid with same almondType, Grower, Field, and NOT full
        '''
        return case1(perfectCells)
    if(len(case2Cells) != 0):
        '''
        CASE 2 --> exists in grid & is full so add to neighbor
        DONE! QUERY: check if cells exist in the grid with same almondType, Grower, Field, and IS full
        '''
        return case2(almostPCells)
    if(len(case3Cells) != 0):
        '''
        CASE 3 --> doesn’t exist in grid & almond type exists
        DONE! QUERY: Check if cells exit with same almond type
        '''
        almondPQ = fillAlmondPQC3(load.almond_type)
        return case3(almondPQ)
    else:
        '''
        CASE 4 --> doesn’t exist but block empty
        CASE 5 --> doesn't exist but block fuull
        '''
        CellNeighbor = case4()
        '''
        if CellNeighbor is None:
            return case5()
        '''
        return CellNeighbor
