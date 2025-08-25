# Copyright (c) 2025, tharun and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class Visitor(Document):
    pass
    # def validate(self):
    #     if self.out_time and self.in_time and self.out_time < self.in_time:
    #         frappe.throw("Out Time cannot be earlier than In Time.")


@frappe.whitelist()
def get_info(name):
    if not name:
        return 'Name is Missing!'
    visitor = frappe.get_doc('Visitor', name)
    
    return visitor.mobile_number
