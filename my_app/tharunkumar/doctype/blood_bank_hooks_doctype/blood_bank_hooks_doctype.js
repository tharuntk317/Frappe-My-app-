// Copyright (c) 2025, tharun and contributors
// For license information, please see license.txt

frappe.ui.form.on("Blood Bank Hooks Doctype", {
    refresh: function(frm) {

        // Access custom bootinfo


        // Add custom button
        frm.add_custom_button('Change', () => {
            frappe.call({
                method: "my_app.tharunkumar.doctype.blood_bank_hooks_doctype.blood_bank_hooks_doctype.hod",
                args: {
                    doctype: frm.doc.doctype,
                    name: frm.doc.name
                    // You can add more args here if needed
                },
                callback: function(r) {
                    if (r.message) {
                        console.log(r.message);
                        frappe.msgprint("Server Response: " + r.message);
                    }
                }
            });
        });

    }
});



// frappe.ui.form.on("Blood Bank Hooks Doctype", {
//     onload: function(frm) {
//         // Access frappe.boot directly
//         if (frappe.boot && frappe.boot.my_custom_message) {
//             frappe.msgprint(frappe.boot.my_custom_message);
//             console.log(frappe.boot.my_custom_message);
//         } else {
//             frappe.msgprint("No custom message found in frappe.boot");
//         }
//     }
// });

