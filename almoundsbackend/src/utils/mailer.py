import smtplib as smtp
from os import getenv  # put the password and username there
from ..models.admin import Admin
from ..models.user import User

server = 'smtp.gmail.com'
email = getenv('ALMOUNDS_EMAIL')
pwd = getenv('ALMOUNDS_PASS')


def email_admin(user: User) -> None:
    '''
    Emails all admins in the system the password of the user\n

    Params:\n
    username --> User's username\n
    password --> User's password\n
    admin --> List of emails of all admins\n
    '''

    message = []
    message.append("Subject: Forgot Password request by %s %s\n\n" %
                   (user.first_name, user.last_name))
    message.append("To Whom It May Concern:\n")
    message.append("The following user has forgot their password, here are their login credentials:\n")
    message.append("Username: %s\n" % (user.username))
    message.append("Password: %s\n" % (user.password))
    message.append("Cheers, The Almounds Team")
    to_send = ''.join(message)

    admins = Admin.get_all_admins()

    TLS = 587
    for admin in admins:
        with smtp.SMTP(server, TLS) as s:
            s.ehlo()
            s.starttls()
            print(email)
            print(pwd)
            s.login(email, pwd)
            s.sendmail(email, admin.email, to_send)
