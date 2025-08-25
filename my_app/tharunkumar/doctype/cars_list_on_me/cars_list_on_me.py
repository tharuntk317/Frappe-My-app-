
import frappe
from frappe.model.document import Document


class CarsListOnMe(Document):
    pass

# @frappe.whitelist()
# def calculate_gst(price):
#     price = int(price)
#     gst_rate = 10
#     gst = price * gst_rate / 100
#     return gst

# import frappe
from frappe import _

def send_birthday_email():
    recipients = ["tharuntk317@gmail.com"]
    reminder_text = "Today's Birthday List 🎉"
    birthday_persons = [
        {"name": "Tharun", "dob": "2000-08-21"},
        {"name": "Alice", "dob": "1995-08-21"}
    ]
    message = "Don't forget to wish them!"
    
    frappe.sendmail(
        recipients=recipients,
        subject=_("Birthday Reminder"),
        template="birthday_reminder",
        args=dict(
            reminder_text=reminder_text,
            birthday_persons=birthday_persons,
            message=message
        ),
        header=_("Birthday Reminder 🎂")
    )

    
