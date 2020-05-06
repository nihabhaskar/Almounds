from math import pow
from numpy import inf
import heapq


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


def distanceFromElevator(cellList):

     q = []
     # for loop over the cellsList
     for cell in cellList:
         minDist = float(inf)
         currEl = Elevator('null',0 ,0 )

         # query for available elevators
         el1 = Elevator('el1', 5 ,6 )
         el2 = Cell('el2', 4 , 8)
         el3 = Cell('el3', 3 ,7)

         elevatorList = [ el1, el2, el3 ]

         for e in elevatorList:
             # will need to replace .x and .y calls with database calls
             # need to abs here?
             dist = abs(pow((e.x - cell.x) , 2) - pow((e.y - cell.y),2))
             if dist < minDist:
                 minDist = dist
                 currEl = e
         # push onto the PQ that we are returning
         heapq.heappush(q, ( minDist, currEl, cell ))

     return q


def case1(perfectCells):

    q = distanceFromElevator(perfectCells)
    while q:
        next_item = heapq.heappop(q)
        # update DB stuff
        # 0 is dist, 1 is elevator, 2 is cell
        # returning name for NOW
        return next_item[2].name



# case 2 and 3 reuse same logic, what changes is what lists ( from DB are gathered/currently passed in )
def case2(almostPCells):

    q = distanceFromElevator(almostPCells)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)
        # 2 is cell location in PQ
        cell = next_item[2]

        # query database for empty_cells!!
        # TODO: organize empty_cells from PQ in order of distances away from cell
        # pop the first from that ordering and return it
        # set all corresponding fields
        # return cell


def case3(almondPQ):

    q = distanceFromElevator(almondPQ)
    while q:
        # pop the one with smallest dist to available elevator
        next_item = heapq.heappop(q)

        cell = next_item[2]

        # query database for empty_cells!!
        # TODO: organize empty_cells from PQ in order of distances away from cell
        # pop the first from that ordering and return it
        # set all corresponding fields
        # return cell


# TESTING  DISTANCE FROM CELLS

print('Distance from Cells Testing')
print('---------------------------')

# example cell list
cell11 = Cell('cell1', 1 ,1 )
cell22 = Cell('cell2', 0 , 0)
cell33 = Cell('cell3', 2 ,2)

cellList = [ cell11, cell22, cell33 ]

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

