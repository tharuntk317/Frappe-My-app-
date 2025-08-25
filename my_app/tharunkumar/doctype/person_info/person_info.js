// Copyright (c) 2025, tharun and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Person Info", {
// 	refresh(frm) {
//           frm.custom_buttons = {
//             "Create New Person": function() {
//                 frappe.new_doc("Person Info");
//             }
//           };
//           frm.add_custom_button("Create New Person", frm.custom_buttons["Create New Person"]);          
//             frm.add_custom_button("View All Persons", function() {  
//                 frappe.set_route("List", "Person Info");
//             });
// 	},
// });

// frappe.ui.form.on("Person Info", {
// 	refresh(frm) {
// 		// Create New Person
// 		frm.add_custom_button("Create New Person", function () {
// 			frappe.new_doc("Person Info");
// 		});

// 		// View All Persons
// 		frm.add_custom_button("View All Persons", function () {
// 			frappe.set_route("List", "Person Info");
// 		});

// 		// View Persons (Age > 25)
// 		frm.add_custom_button("Age > 25", function () {
// 			frappe.set_route("List", "Person Info", {
// 				"age": [">", 25]
// 			});
// 		});
// 	},
// 	onload: function(frm) {
//     frm.set_query('car_list_on_me', function() {
//         return {
//             filters: {
//                 car_available_or_not: 'Available'
//             }
//         };
//     });
// }

//     }
// });

//   refresh(frm) {
//         // Create New Person
//         frm.add_custom_button("Create New Person", function () {
//             frappe.new_doc("Person Info");
//         });

//         // View All Persons
//         frm.add_custom_button("View All Persons", function () {
//             frappe.set_route("List", "Person Info");
//         });

//         // View Persons (Age > 25)
//         frm.add_custom_button("Age > 25", function () {
//             frappe.set_route("List", "Person Info", {
//                 "age": [">", 25]
//             });
//         });
//     },


// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         // Clear previously added buttons to avoid duplicates
//         // Add custom buttons again
//         frm.add_custom_button("Create New Person", function () {
// frappe.msgprint('thsdeufkf')

//             frappe.new_doc("Person Info");

//         });

//         frm.add_custom_button("View All Persons", function () {
// frappe.msgprint('thsdeufkf')

//             frappe.set_route("List", "Person Info");
//         });

//         frm.add_custom_button("Age > 25", function () {
// frappe.msgprint('thsdeufkf')

//             frappe.set_route("List", "Person Info", {
//                 age: [">", 25]
//             });
//         });
//         frm.clear_custom_buttons();

//     }
// });

// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         frappe.msgprint("Script is running...");

//         // Step 2: Decide where to append the control
//         let parent_wrapper;
//          parent_wrapper = frm.$wrapper;

//         // if (frm.fields_dict.custom_html) {
//         //     // If the custom HTML field exists, use it
//         //     parent_wrapper = frm.fields_dict.custom_html.wrapper;
//         // } else {
//         //     // Otherwise append to the form container
//         //     parent_wrapper = frm.$wrapper;
//         // }

//         // Step 3: Create a wrapper div inside the parent
//         let $wrapper = $('<div style="margin-top:10px;"></div>').appendTo(parent_wrapper);

//         // Step 4: Create the control
//         let control = frappe.ui.form.make_control({
//             df: {
//                 fieldname: "my_field",
//                 fieldtype: "Data",
//                 label: "My Custom Field",
//                 placeholder: "Enter something...",
//                 reqd: 1
//             },
//             parent: $wrapper,
//             render_input: true
//         });

//         control.refresh();

//         // Step 5: Add change listener
//         control.$input.on("change", function () {
//             frappe.msgprint("You entered: " + control.get_value());
//         });
//     }
// });


// frappe.ui.form.on("Person Info",{
//     refresh:function(frm){
//             let parent_wrapper;
//             parent_wrapper = frm.$wrapper
//             let $wrapper = $('<div style="margin-20px"></div>').append(parent_wrapper)
//             let container = frappe.ui.form.make_control({
//                 df:{
//                     fieldname:'car_name',
//                     fieldtype:'Data',
//                     lable:"Car Name",
//                     placeholder:"enter car Name",
//                     reqd:1
//                 },
//                 parent:$wrapper,
//                 render_input:true
//             })
//             container.refresh()
//             container.$input.on("change",function(){
//                 frappe.msgprint('message is :'+container.get_value())
//             })
            
//     }

// })

// frappe.ui.form.on("Person Info", {
//     refresh: function(frm) {
//         // Use the form wrapper (you could also use an HTML field wrapper)
//         let parent_wrapper = frm.$wrapper;

//         // Create a div inside the wrapper
//         let $wrapper = $('<div style="margin:20px;"></div>').appendTo(parent_wrapper);

//         // Create the custom control
//         let container = frappe.ui.form.make_control({
//             df: {
//                 fieldname: 'car_name',
//                 fieldtype: 'Data',
//                 label: "Car Name", // Fixed typo
//                 placeholder: "Enter car name",
//                 reqd: 1
//             },
//             parent: $wrapper,
//             render_input: true
//         });

//         container.refresh();

//         // Handle value change
//         container.$input.on("change", function() {
//             frappe.msgprint('Message is: ' + container.get_value());
//         });
//     }
// });
 
// frappe.ui.form.on('Person Info', { 
//     refresh(frm) {
//         frm.set_df_property('name1', 'formatter', function(value, df, options, doc) {
//             let color = {
//                 "Tharun kumar": "orange",
//                 "Jane Smith": "blue",
//                 "Completed": "green",
//                 "Cancelled": "red"
//             }[value] || "black";

//             return `<span style="color:${color}; font-weight:bold;">${value}</span>`;
//         });
//     }
// });

// Function to set a formatter dynamically for any field in any DocType
// function set_field_formatter(doctype, fieldname, formatter_fn) {
//     if (frappe.meta.docfield_map[doctype] && frappe.meta.docfield_map[doctype][fieldname]) {
//         frappe.meta.docfield_map[doctype][fieldname].formatter = formatter_fn;
//     } else {
//         console.warn(`Field "${fieldname}" not found in DocType "${doctype}"`);
//     }
// }

// // Example usage for Person Info → name1 field
// set_field_formatter('Person Info', 'name1', (value) => {
//     if (!value) return value;

//     // Example: dynamic style based on first letter
//     let firstLetter = value.charAt(0).toUpperCase();

//     if (firstLetter === 'A') {
//         return `<span style="color:green;">🅰 ${value}</span>`;
//     } else if (firstLetter === 'B') {
//         return `<span style="color:blue;">🅱 ${value}</span>`;
//     }
//     return `<span style="color:gray;">${value}</span>`;
// });

// Directly change how 'name1' is displayed in Person Info
// frappe.meta.docfield_map['Person Info'].name1.formatter = (value) => {
//     if (value === 'Tharun kuma') {
//         return '🟢 ' + value;  // green dot
//     }
//     return '🔵 ' + value;      // blue dot for others
// };


// frappe.listview_settings['Person Info'] = {
//     formatters: {
//         name1(value, df, doc) {
//             if (value === "Tharun kumar") {
//                 return `<span style="color:green; font-weight:bold;">${value}</span>`;
//             }
//             return `<span style="color:blue;">${value}</span>`;
//         }
//     }
// };

// frappe.meta.docfield_map['Person Info'].age.formatter = (value) => {
//     return value === 48
//         ? '🟢 ' + value
//         : '🔵 ' + value;
// };

// Apply a global formatter for the 'name1' field of the Person Info DocType
// frappe.meta.docfield_map['Person Info'].name1.formatter = (value) => {
//     if (value === 'John Doe') {
//         return `<span style="
//             color: green;
//             font-weight: bold;
//             background-color: #e6ffe6;
//             padding: 2px 6px;
//             border-radius: 4px;
//         ">🟢 ${value}</span>`;
//     }
//     else {
//         return `<span style="
//             color: blue;
//             font-style: italic;
//             background-color: #e6f0ff;
//             padding: 2px 6px;
//             border-radius: 4px;
//         ">🔵 ${value}</span>`;
//     }
//     // Default style
//     return `<span style="
//         color: gray;
//         background-color: #f0f0f0;
//         padding: 2px 6px;
//         border-radius: 4px;
//     ">⚪ ${value}</span>`;
// };

// frappe.listview_settings['Person Info'] = {
//     // fetch once to avoid extra queries
//     add_fields: ["name1", "age"],

//     // colored dot at left
//     get_indicator(doc) {
//         if (doc.age > 50) return ["Senior", "red", "age,>,50"];
//         if (doc.age >= 19) return ["Adult", "green", "age,>=,19"];
//         return ["Minor", "orange", "age,<,19"];
//     },

//     // per-column formatting
//     formatters: {
//         // Always show name1 in red bold text
//         name1(value, df, doc) {
//             if (!value) return value;
//             return `<span style="color:red; font-weight:bold;">
//                 ${frappe.utils.escape_html(value)}
//             </span>`;
//         },

//         // Highlight age based on value
//         age(value) {
//             if (value == null) return value;
//             const chip =
//                 "display:inline-block;min-width:36px;text-align:center;padding:2px 6px;" +
//                 "border-radius:8px;font-weight:700;";
//             if (value > 50) {
//                 return `<span style="${chip} background:#ffe8e6;border:1px solid #ffb3ad;color:#b00020;"
//                   title="Age > 50">${value}</span>`;
//             } else if (value >= 19) {
//                 return `<span style="${chip} background:#e8fff0;border:1px solid #b6f0c6;color:#087f23;"
//                   title="Adult">${value}</span>`;
//             }
//             return `<span style="${chip} background:#fff7e6;border:1px solid #ffd9a1;color:#a35d00;"
//               title="Minor">${value}</span>`;
//         }
//     },

//     // Toolbar buttons in list view
//     onload(listview) {
//         // Quick filter for adults
//         listview.page.add_inner_button(__('Show Adults'), () => {
//             listview.filter_area.add([["Person Info", "age", ">", "18"]]);
//         });

//         // Quick filter for VIP names
//         listview.page.add_inner_button(__('Only VIPs'), () => {
//             listview.filter_area.add([["Person Info", "name1", "in", "John Doe,Jane Smith"]]);
//         });
//     }
// };

// frappe.listview_settings['Person Info'] = {
//     formatters: {
//         name1(value) {
//             return `<span style="color:red; font-weight:bold;">${value}</span>`;
//         }
//     }
// };



// frappe.listview_settings['Person Info'] = {
//   // fetch once to avoid extra queries
//   add_fields: ["name1", "age"],

//   // colored dot at left
//   get_indicator(doc) {
//     if (doc.age > 50) return ["Senior", "red", "age,>,50"];
//     if (doc.age >= 19) return ["Adult", "green", "age,>=,19"];
//     return ["Minor", "orange", "age,<,19"];
//   },

//   // per-column formatting
//   formatters: {
//     name1(value, df, doc) {
//       if (!value) return value;
//       // badge styles
//       const base =
//         "display:inline-block;padding:3px 8px;border-radius:12px;" +
//         "font-weight:600;letter-spacing:.2px;";
//       if (value === "John Doe") {
//         return `<span title="VIP"
//           style="${base} background:#e6ffe6;border:1px solid #b8e6b8;color:#087f23;">
//           🟢 ${frappe.utils.escape_html(value)}
//         </span>`;
//       }
//       if (value === "Jane Smith") {
//         return `<span title="Priority"
//           style="${base} background:#e6f0ff;border:1px solid #c2d6ff;color:#1a52b0;font-style:italic;">
//           🔵 ${frappe.utils.escape_html(value)}
//         </span>`;
//       }
//       return `<span
//         style="${base} background:#f3f4f6;border:1px solid #e5e7eb;color:#374151;">
//         ⚪ ${frappe.utils.escape_html(value)}
//       </span>`;
//     },

//     age(value) {
//       if (value == null) return value;
//       // chip styles
//       const chip =
//         "display:inline-block;min-width:36px;text-align:center;padding:2px 6px;" +
//         "border-radius:8px;font-weight:700;";
//       if (value > 50) {
//         return `<span style="${chip} background:#ffe8e6;border:1px solid #ffb3ad;color:#b00020;"
//           title="Age > 50">${value}</span>`;
//       } else if (value >= 19) {
//         return `<span style="${chip} background:#e8fff0;border:1px solid #b6f0c6;color:#087f23;"
//           title="Adult">${value}</span>`;
//       }
//       return `<span style="${chip} background:#fff7e6;border:1px solid #ffd9a1;color:#a35d00;"
//         title="Minor">${value}</span>`;
//     }
//   },

//   onload(listview) {
//     // quick filter buttons
//     listview.page.add_inner_button(__('Show Adults'), () => {
//       listview.filter_area.add([["Person Info", "age", ">", "18"]]);
//     });
//     listview.page.add_inner_button(__('Only VIPs'), () => {
//       listview.filter_area.add([["Person Info", "name1", "in", "John Doe,Jane Smith"]]);
//     });
//   }
// };


// function showCustomAlert() {
//     frappe.msgprint("This is a custom alert from external JS!");
// }

// frappe.ui.form.on('Person Info', {
//     refresh(frm) {
//         frm.add_custom_button("click Here",()=>{
//               frappe.require("/home/tharun/tharun-bench/apps/my_app/my_app/public/js/script.js", function() {
//             console.log("Custom JS loaded!");
//             showCustomAlert();
//         });
//         })
      
//     }
// });

// frappe.provide("my_app.tharunkumar.doctype.person_info");

// my_app.tharunkumar.doctype.person_info.CustomForm = class CustomForm {
//     constructor(frm) {
//         this.frm = frm;
//     }

//     greet() {
//         frappe.msgprint("Hi " + this.frm.doc.name1);
//     }
// };

// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         let custom = new my_app.tharunkumar.doctype.person_info.CustomForm(frm);
//         custom.greet();
//     }
// });

// let value = "2025-08-11";
// let df = { fieldtype: "Date" };

// let formatted = frappe.format(value, df);
// console.log(formatted); 

// https://yoursite.com/desk#Form/Sales Order/SO-0001

// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         frm.add_custom_button("View All Persons", function () {
//             frappe.set_route("Client Formatter", "client_script_list");
//         });
//     }
// });

// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         frm.add_custom_button("View All Persons", function () {
//             frappe.set_route("List", "Cars List On Me");
//         });
//     }
// });

// frappe.ui.form.on("Person Info", {
//     refresh(frm) {
//         frm.add_custom_button("Go to Specific Record", function () {
//             frappe.set_route("Form", "Person Info", "OD-0014"); 
//             // "PER-0005" = document name (can be dynamic)
//         });
//     }
// });


// frappe.ui.form.on('Person Info', {
//     refresh(frm) {
//         let route = frappe.get_route();
//         frappe.msgprint(
//            `'you are' ${route}`
//         );
//         if (route[0] === "Form" && route[1] === "Person Info" && route[2] === "PER-0005") {
//             frappe.msgprint("You are viewing record PER-0005!");
//         }
//     }
// });

// frappe.ui.form.on('Person Info', {
//     refresh(frm) {
//         // Add a custom button to open the dialog
//         frm.add_custom_button("Open Dialog", () => {
//             let d = new frappe.ui.Dialog({
//                 title: 'Enter details',
//                 fields: [
//                     {
//                         label: 'First Name',
//                         fieldname: 'first_name',
//                         fieldtype: 'Data'
//                     },
//                     {
//                         label: 'Last Name',
//                         fieldname: 'last_name',
//                         fieldtype: 'Data'
//                     },
//                     {
//                         label: 'Age',
//                         fieldname: 'age',
//                         fieldtype: 'Int'
//                     }
//                 ],
//                 size: 'small', // small, large, extra-large
//                 primary_action_label: 'Submit',
//                 primary_action(values) { 
//                     frappe.msgprint(`You entered: ${values.first_name} ${values.last_name}, Age: ${values.age}`);
//                     d.hide();
//                 }
//             });

//             d.show();
//         });

//     }
// });

// frappe.ui.form.on('Person Info', {
//     refresh(frm) {
//         frm.add_custom_button("Open Dialog", () => {
//             let d = new frappe.ui.Dialog({
//                 title: 'Enter details',
//                 fields: [
//                     { label: 'First Name', fieldname: 'first_name', fieldtype: 'Data', reqd: 1 },
//                     { label: 'Last Name',  fieldname: 'last_name',  fieldtype: 'Data' },
//                     { label: 'Age',        fieldname: 'age',        fieldtype: 'Int' }
//                 ],
//                 size: 'small',
//                 primary_action_label: 'Create',
//                 async primary_action(values) {
//                     try {
//                         // Build the new doc (adjust fieldnames to your doctype!)
//                         const full_name = `${values.first_name || ''} ${values.last_name || ''}`.trim();
//                         const new_doc = {
//                             doctype: 'Person Info',
//                             // map fields as per your DocType
//                             name1: full_name,           // if you have a "name1" field
//                             first_name: values.first_name,
//                             last_name: values.last_name,
//                             age: values.age ? parseInt(values.age, 10) : null
//                         };

//                         // Create the doc from client (returns a Promise)
//                         const inserted = await frappe.db.insert(new_doc);

//                         frappe.msgprint({
//                             title: 'Created',
//                             message: `New Person created: <b>${inserted.name}</b>`,
//                             indicator: 'green'
//                         });

//                         d.hide();

//                         // Optional: pre-apply a filter to show the new record on list
//                         frappe.route_options = { name: ['=', inserted.name] };
//                         frappe.set_route('List', 'Person Info');
//                     } catch (e) {
//                         console.error(e);
//                         frappe.msgprint({
//                             title: 'Error',
//                             message: 'Could not create the record.',
//                             indicator: 'red'
//                         });
//                     }
//                 }
//             });

//             d.show();
//         });
//     }
// });


// frappe.prompt([
//     {
//         label: 'First Name',
//         fieldname: 'first_name',
//         fieldtype: 'Data'
//     },
//     {
//         label: 'Last Name',
//         fieldname: 'last_name',
//         fieldtype: 'Data'
//     },
// ], (values) => {
//     console.log(values.first_name, values.last_name);
// })


// frappe.ui.form.on('Person Info', {
// refresh:function(frm){
//     frm.add_custom_botton("make",{
//      let doc = frappe.new_doc('Person Info')
//       doc.name1 = 'Faruck'
//         frappe.msgprint('success')
//     })
// }
// })

// frappe.ui.form.on('Person Info', {
//     refresh: function(frm) {
//         frm.add_custom_button("Make", function() {
//             frappe.db.insert({
//                 doctype: 'Person Info',
//                 name1: 'Faruck'
//             }).then(new_doc => {
//                 frappe.msgprint(`Success! Created: ${new_doc.name}`);
//             }).catch(err => {
//                 console.error(err);
//                 frappe.msgprint('Error creating record.');
//             });
//         });
//     }
// });

frappe.ui.form.on('Person Info', {
  refresh(frm) {
    frm.add_custom_button('Pick Persons', () => {
      const d = new frappe.ui.form.MultiSelectDialog({
        doctype: "Person Info",
        target: frm,                  
        setters: {
          name1: null,                  
          age: null
        },
        add_filters_group: 1,
        get_query() {
          return { filters: { docstatus: ['!=', 2] } };
        },
        action(selections) {
          frappe.msgprint(`Selected: ${selections.join(', ')}`);
          d.dialog.hide();             
        }
      });
    });
  }
});



