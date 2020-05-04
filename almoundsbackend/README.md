# Almounds Backend

Hello new Almound!! Welcome to the Almounds Backend, written in Python3 and utilizing Flask SQLAlchemy. Read below for **style guidelines**, **documentation**, and the description of different layers of the backend.

## Important Links
  - [Python3 Documentation](https://docs.python.org/3/)
  - [Flask Documentation](https://flask.palletsprojects.com/en/1.1.x/)
  - [Flask SQLAlchemy](https://flask-sqlalchemy.palletsprojects.com/en/2.x/) for models, queries, filters. You. Name. It.
  - [HTTP Status Codes](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes)

## Database Layer: Models + Queries
  - Located under `database` folder
    - snake_case for file names like `user.py`
  - Refer to [Flask SQLAlchemy](https://flask-sqlalchemy.palletsprojects.com/en/2.x/models/) documentation for **models**
  - EveryWordIsCapitalized for class names like `class User(db.Model)`
  - Class headers (below class name)
    ```
    """
    Represents a user in the database with relevant attributes
    Fields:
    id --> User ID. Unique to every user.
    email --> User's email. Unique, primary key.
    first_name --> User's first name.
    last_name --> User's last name.
    phone_number --> User's phone number.
    role --> User's role in the application.
    language --> User's language preference for the application.
    @author sravyabalasa
    """
    ```
   
   - Refer to [Flask SQLAlchemy](https://flask-sqlalchemy.palletsprojects.com/en/2.x/queries/#inserting-records) documentation for **queries, filter_by**
      - Ex: `User.query.filter_by...`
   - snake_case for function names like `def find_all_users_for...`
   - Must annotate your return types! 
      - Returning an object from the same class: `from __future__ import annotations`
      - Refer to [typing](https://docs.python.org/3/library/typing.html) for annotating Optional, List, Dict, etc.
   - Function headers (below function name)
      ```
      """
      Returns the student's checkoff score in this suite\n
      Params:\n
      student_id --> student to find checkoff for\n
      Return:\n
      Student's score in the checkoff suite\n
      """
      ```
      
## Accessing the Database in Docker
  - Run the following commands
    - `docker-compose up -d --build`
      - Don't do the -d if you want to see errors as they show up, then run everything else in another window
    - `docker exec -it almounds_db psql -U postgres` to enter a postgres shell
    - `\c almound_development`
  - Refer to [this link](https://www.postgresqltutorial.com/psql-commands/) for psql commands
  - Example of a Query:
    - `SELECT * FROM "USER" WHERE username='sbalasa';`
    - Double quotes are needed for table names if there are capitals, single quotes for values
  - Example of an Insert:
    - `INSERT INTO "USER" (username, password, first_name, last_name, admin, escort, scaler, language, logged_in) values ('sbalasa', 'password', 'sravya', 'balasa', TRUE, FALSE, FALSE, 'spanish', FALSE);`

## API layer
  - IMPORTANT: We will be using [Flask Blueprints](https://flask.palletsprojects.com/en/1.1.x/blueprints/)
    - Make sure you create a blueprint in your `api/file.py` file and register it in `__init__.py`
  - Use [Postman](https://www.postman.com/) to test
    - Ask if you need help on Postman or such, big lazy to put screenshots!
    
