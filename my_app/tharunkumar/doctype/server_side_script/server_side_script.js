// Copyright (c) 2025, tharun and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Server Side Script", {
// 	refresh(frm) {

// 	},
// });
// frappe.ui.form.on("Server Side Script", {
//     age: function(frm) {
//         frappe.throw("This is a client-side script error message.");
//     }
// });




// frappe.ui.form.on("Server Side Script", {
//     refresh(frm) {
//       document.body.style.backgroundColor = "green";
//       frappe.msgprint("Welcome to the Server Side Script form!");
//     }
// });

frappe.ui.form.on("Server Side Script", {
    refresh(frm) {
        frm.$wrapper.css("background-color", "blue");
        // frappe.msgprint("Welcome to the Server Side Script form!");
    }
});

frappe.ui.form.on("Server Side Script", {
    refresh(frm) {
        frm.fields_dict["first_name"].$wrapper.css("background-color", "#1dca34ff"); 
    }
});

frappe.ui.form.on("Server Side Script", {
    after_save: function(frm) {
       frm.document.body.style.backgroundColor = "red";
}
}
)




 