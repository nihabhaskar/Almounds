# Backend


  - docker exec -it almounds_db psql -U postgres

- Models
  - SQLAlchemy documentation/guidelines
  - classes - first letter in every word is capitalized
  - comments
  
    """
    Represents a user in the database with relevant attributes\n
    Fields:\n
    id --> User ID. Unique to every user.\n
    email --> User's email. Unique, primary key.\n
    first_name --> User's first name.\n
    last_name --> User's last name.\n
    phone_number --> User's phone number.\n
    role --> User's role in the application.\n
    language --> User's language preference for the application.\n
    @author sravyabalasa
    """
    
- Models - Queries
    - snake case
    - type annotations (optional, none, etc.)
    """
    Returns the student's checkoff score in this suite\n
    Params:\n
    student_id --> student to find checkoff for\n
    Return:\n
    Student's score in the checkoff suite\n
    """
    
- API syntax
    
