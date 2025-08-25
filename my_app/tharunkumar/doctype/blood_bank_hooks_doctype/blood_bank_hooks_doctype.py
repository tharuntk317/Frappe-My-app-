# Copyright (c) 2025, tharun and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class BloodBankHooksDoctype(Document):
	pass
import frappe

@frappe.whitelist()
def hod(doctype, name):
    """
    Sends a test email to the email address stored in the given document.
    """
    try:
        doc = frappe.get_doc(doctype, name)

        # Ensure the document has an email field
        if not getattr(doc, "email", None):
            return "❌ No email found in the document."

        # Send email
        frappe.sendmail(
            recipients=[doc.email],
            subject=f"Hello from ERPNext - {doc.name}",
            message="This is a test email from ERPNext."
        )

        return "✅ Email sent successfully!"
    
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Email Send Error")
        return f"❌ Failed to send email: {str(e)}"

