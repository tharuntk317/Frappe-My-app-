frappe.ui.form.on('Cars List On Me',{
    refresh(frm){
        frm.add_custom_button('Buy Now', ()=>{
            // let name = 'Brit'
            frappe.call({
                method:"my_app.tharunkumar.doctype.cars_list_on_me.cars_list_on_me.send_birthday_email",
                args: {
                    p:frm.doc.price
                },
                callback:(...r)=>{
                    if(r.message){
                        frappe.msgprint(`Bill Amt Number: ${r.message}`)
                    }else{
                        frappe.throw('Error')
                    }
                }
            })
            
        })
    }
})



// frappe.ui.form.on('Cars List On Me',{
//     refresh(frm){
//         frm.add_custom_button('Buy Now', ()=>{
//             // let name = 'Brit'
//             frappe.call({
//                 method:"my_app.tharunkumar.doctype.visitor.visitor.get_info",
//                 args: {
//                     name: name
//                 },
//                 callback:(r)=>{
//                     if(r.message){
//                         frappe.msgprint(`Visitor Number: ${r.message}`)
//                     }else{
//                         frappe.throw('Error')
//                     }
//                 }
//             })
            
//         })
//     }
// })