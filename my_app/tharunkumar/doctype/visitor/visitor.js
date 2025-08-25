// Copyright (c) 2025, tharun and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Visitor", {
// 	refresh(frm) {

// 	},
// });
frappe.ui.form.on('Visitor', {
    refresh: function(frm) {
        if (frm.doc.status === "Checked In") {
            frm.add_custom_button('Check Out', () => {
                frm.set_value('out_time', frappe.datetime.now_datetime());
                frm.set_value('status', 'Checked Out');
                frm.save();
            });
        }
    },
       onload: function(frm) {
        frm.set_query("host_employee", () => {
            return {
                filters: {
                    status: "Active"
                }
            };
        });
    }
});



