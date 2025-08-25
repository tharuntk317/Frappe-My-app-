# Copyright (c) 2025, tharun and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class ServerSideScript(Document):
    def validate(self):
        self.new_doc()  # Correct method call
    
    def new_doc(self):
        f=frappe.new_doc("Client Side Scripting")
        f.first_name = "Kumutha"
        f.middle_name = "Kumar"
        f.last_name = "Reddy"
        f.full_name = f"{f.first_name} {f.middle_name} {f.last_name}"
        
        f.save()  
    
    # def validate(self):
    #     self.get_doc()  # Correct method call

    # def get_doc(self):
    #     # Fetch linked document from another Doctype
    #     doc = frappe.get_doc("Client Side Scripting", self.client_side_list)
    #     frappe.msgprint(f"Client Side Scripting Name: {doc.name}, Description: {doc.full_name}")
    #     for row in doc.get("family_members"):
    #         frappe.msgprint(f"Family Member Name: {row.name}, Age: {row.age}, Relationship: {row.relation}")


    # def get_doc(self):
    #     # Assuming 'client_side_list' is a Link field to "Client Side Scripting"
    #     doc = frappe.get_doc("Client Side Scripting", self.client_side_list)
    #     frappe.msgprint(f"Client Side Scripting Name: {doc.first_name}, Description: {doc.full_name}")


# class ServerSideScript(Document):
    #----------------------------parent access-----------------------------
    # def validate(self):
    #     full_name = f"{self.first_name} {self.middle_name} {self.last_name}"
    #     frappe.msgprint(f"Server full name is '{full_name}'")
    #----------------------------child access-----------------------------
    # def validate(self):
    #     for row in self.get("family_members"):
    #         frappe.msgprint(f"Family Member Name: {row.name}, Age: {row.age}, Relationship: {row.relation}")
    # #----------------------------doctype to doctype value fleching -----------------------------
    #  def validate(self):
    #      self.get_doc():
    #  def get_doc(self):
    #      doc = frappe.get_doc("Client Side Scripting", self.client_side_list)
    #      frappe.msgprint(f"Client Side Scripting Name: {doc.first_name}, Description: {doc.full_name}")

# class ServerSideScript(Document):
#     def validate(self):
#         frappe.msgprint("Server full name is '{0}'").format(self.first_name+" " + self.meddle_name+" " + self.last_name))



