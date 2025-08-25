// Copyright (c) 2025, tharun and contributors
// For license information, please see license.txt

// frappe.ui.form.off("Client Side Scripting", {
// 	refresh(frm) {
//    frappe.msgprint("Welcome to the Client Side Scripting form!");
// 	},
// });
// frappe.ui.form.on("Family Members", {
//     name1: function(frm) {
//         console.log("Name1 field has been changed!");
//         frappe.msgprint("Name1 field has been changed!");
//     },

//     age: function(frm, cdt, cdn) {
//         frappe.msgprint("Age field has been changed!");
//     }
// });
// frappe.ui.form.on("client_side_scripting", {
// after_save:(frm)(
//     frappe.msgprint(__("the full name is '{0}'"),
//     [frm.doc.first_name+" "+frm.doc.middle_name+" "+frm.doc.last_name])),
// //    frm.console.log('hellow')
// })
// frappe.ui.form.on("client_side_scripting", {
//     after_save: function(frm) {
//         let n = [frm.doc.first_name + " " + frm.doc.middle_name + " " + frm.doc.last_name]
//         // show full name using msgprint
//         frappe.msgprint(__("the full name is",n));
//         console.log("hellow");
//     },
//     for(let row of frm.doc.family_members) {
//         console.log("Family Member Name: " + row.name1);
//         frappe.msgprint(__("Family Member Name: {0}", [row.name1]));
//     }
// });

// frappe.ui.form.on("client_side_scripting", {
//     after_save: function(frm) {
//         let n = [frm.doc.first_name + " " + frm.doc.middle_name + " " + frm.doc.last_name];

//         // show full name using msgprint
//         frappe.msgprint(__("The full name is: {0}", n));
//         console.log(n);

//         // loop through child table family_members
//         if (frm.doc.family_members && frm.doc.family_members.length > 0) {
//             for (let row of frm.doc.family_members) {
//                 console.log("Family Member Name: " + row.name1);
//                 frappe.msgprint(__("Family Member Name: {0}", [row.name1]));
//                 console.log("Family Member Age: " + row.name1);
//             }
//         }
//     }
// });

// frappe.ui.form.on("Client Side Scripting", {
//     onload: function(frm) {
//         if (frm.is_new()) {
//             frm.set_intro("Welcome to the Client Side Scripting form! You can use this form to test client-side scripting features in Frappe.");
//         }
//     }
// });

// frappe.ui.form.on("Client Side Scripting", {
//     o   if(frm.is_new()) {
//         frm.set_intro("Welcome to the Client Side Scripting form! You can use this form to test client-side scripting features in Frappe.");
//     }
// });

// frappe.ui.form.on("Client Side Scripting", {
//     validate: function(frm) {
//         set_value('full_name', frm.doc.first_name + " " + frm.doc.middle_name + " " + frm.doc.last_name);
//         frappe.msgprint(__("The full name is: {0}", [frm.doc.full_name]));

//         let row = frm.add_child("family_members",{
//             name1: frm.doc.full_name,
//             age: frm.doc.age    
//         })
//     }
// });

// frappe.ui.form.on("Client Side Scripting", {
//     validate: function(frm) {
//         let full_name = frm.doc.first_name + " " + frm.doc.middle_name + " " + frm.doc.last_name;

//         frm.set_value('full_name', full_name);

//         frappe.msgprint(__("The full name is: {0}", [full_name]));

//         let row = frm.add_child("family_members", {
//             name1: frm.doc.full_name,
//             age: frm.doc.age
//         });

//         frm.refresh_field("family_members");
//     }
// });

// frappe.ui.form.on("Client Side Scripting", {
// enable: function(frm){
//     frm.set_df_property("first_name", "reqd", 1);
// frm.refresh_field("first_name");
//     frappe.msgprint(__("First Name is now required!"));
// }

// })
//     frappe.ui.form.on("Client Side Scripting", {
//     refresh(frm) {
//         frm.add_custom_button('Click Me', () => {
//             frappe.msgprint('Hello, this is a custom button!');
//         }),
//         frm.add_custom_button('click me 1',()=>{
//             frappe.msgprint('Hello, this is another custom button! ---1'),'click me';
//         })
//          frm.add_custom_button('click me 2',()=>{
//             frappe.msgprint('Hello, this is another custom button! ---2'),'click me';
//         })
//     }

// });

// frappe.ui.form.on("Client Side Scripting", {
//     refresh(frm) {
//         // Single button (no group)
//         frm.add_custom_button('Click Me', () => {
//             frappe.msgprint('Hello, this is a custom button!');
//         });

//         // Grouped button: "click me"
//         frm.add_custom_button('click me 1', () => {
//             frappe.msgprint('Hello, this is another custom button! ---1');
//         }, 'click me');

//         frm.add_custom_button('click me 2', () => {
//             frappe.msgprint('Hello, this is another custom button! ---2');
//         }, 'click me');
//     }
// });
// frappe.ui.form.on("Client Side Scripting", {
//     after_save: function(frm) {
//         let full_name = frm.doc.first_name + " " + frm.doc.middle_name + " " + frm.doc.last_name;

//         frm.set_value('full_name', full_name);
//         frappe.msgprint(__("The full name is:{0}", [full_name]));
//     }
// }); 

// frappe.ui.form.make_control({
//  parent: $wrapper.find('.my-control'),
//  df:{
//  label: 'First Name',
//  fieldname: 'first_name',
//  fieldtype: 'Data'
// },
//  render_input: true
// })



